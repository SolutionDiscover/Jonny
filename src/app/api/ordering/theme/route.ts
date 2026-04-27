import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { locations, restaurantThemeSettings } from '@/drizzle/schema';
import { and, eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, MOCK_DEV_LOCATION_ID, getMockDevThemeRecord } from '@/lib/dev-auth';
import { DEFAULT_THEME_SETTINGS, sanitizeThemeSettings } from '@/lib/theme';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const locationId = searchParams.get('locationId');

    if (!locationId) {
      return NextResponse.json({ error: 'locationId required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      if (locationId !== MOCK_DEV_LOCATION_ID) {
        return NextResponse.json({ error: 'Invalid mock location' }, { status: 400 });
      }
      const record = getMockDevThemeRecord();

      return NextResponse.json({
        settings: sanitizeThemeSettings(record.publishedSettings),
        source: 'published',
      });
    }

    const [location] = await db
      .select({ organizationId: locations.organizationId })
      .from(locations)
      .where(eq(locations.id, locationId))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'Invalid location' }, { status: 404 });
    }

    const [theme] = await db
      .select({ publishedSettings: restaurantThemeSettings.publishedSettings })
      .from(restaurantThemeSettings)
      .where(
        and(
          eq(restaurantThemeSettings.locationId, locationId),
          eq(restaurantThemeSettings.organizationId, location.organizationId)
        )
      )
      .limit(1);

    return NextResponse.json({
      settings: sanitizeThemeSettings(theme?.publishedSettings ?? DEFAULT_THEME_SETTINGS),
      source: theme?.publishedSettings ? 'published' : 'default',
    });
  } catch (error) {
    console.error('Error fetching public theme:', error);
    return NextResponse.json({ error: 'Failed to fetch public theme' }, { status: 500 });
  }
}
