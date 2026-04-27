CREATE TYPE "public"."payment_attempt_status" AS ENUM('created', 'requires_payment_method', 'processing', 'succeeded', 'failed', 'cancelled', 'expired');
--> statement-breakpoint
CREATE TABLE "location_payment_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" uuid NOT NULL,
	"location_id" uuid NOT NULL,
	"apple_pay_enabled" boolean DEFAULT true NOT NULL,
	"google_pay_enabled" boolean DEFAULT true NOT NULL,
	"card_enabled" boolean DEFAULT true NOT NULL,
	"pay_at_counter_enabled" boolean DEFAULT false NOT NULL,
	"service_charge_enabled" boolean DEFAULT false NOT NULL,
	"service_charge_percentage_bps" integer DEFAULT 0 NOT NULL,
	"service_charge_label" text DEFAULT 'Service charge' NOT NULL,
	"tips_enabled" boolean DEFAULT true NOT NULL,
	"default_tip_options" jsonb DEFAULT '[0,5,10,12.5,15]'::jsonb NOT NULL,
	"round_up_enabled" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" uuid NOT NULL,
	"location_id" uuid NOT NULL,
	"table_session_id" uuid NOT NULL,
	"guest_session_id" uuid,
	"stripe_payment_intent_id" text,
	"amount_subtotal" integer NOT NULL,
	"service_charge_amount" integer DEFAULT 0 NOT NULL,
	"tip_amount" integer DEFAULT 0 NOT NULL,
	"total_amount" integer NOT NULL,
	"currency" text DEFAULT 'GBP' NOT NULL,
	"status" "payment_attempt_status" DEFAULT 'created' NOT NULL,
	"payment_method_type" text,
	"failure_reason" text,
	"idempotency_key" text NOT NULL,
	"metadata" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "payment_attempts_stripe_payment_intent_id_unique" UNIQUE("stripe_payment_intent_id"),
	CONSTRAINT "payment_attempts_idempotency_key_unique" UNIQUE("idempotency_key")
);
--> statement-breakpoint
ALTER TABLE "location_payment_settings" ADD CONSTRAINT "location_payment_settings_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "location_payment_settings" ADD CONSTRAINT "location_payment_settings_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "payment_attempts" ADD CONSTRAINT "payment_attempts_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "payment_attempts" ADD CONSTRAINT "payment_attempts_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "payment_attempts" ADD CONSTRAINT "payment_attempts_table_session_id_table_sessions_id_fk" FOREIGN KEY ("table_session_id") REFERENCES "public"."table_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "payment_attempts" ADD CONSTRAINT "payment_attempts_guest_session_id_guest_sessions_id_fk" FOREIGN KEY ("guest_session_id") REFERENCES "public"."guest_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
CREATE UNIQUE INDEX "location_payment_settings_location_idx" ON "location_payment_settings" USING btree ("location_id");
--> statement-breakpoint
CREATE INDEX "location_payment_settings_organization_location_idx" ON "location_payment_settings" USING btree ("organization_id","location_id");
--> statement-breakpoint
CREATE INDEX "payment_attempts_table_session_status_idx" ON "payment_attempts" USING btree ("table_session_id","status");
--> statement-breakpoint
CREATE INDEX "payment_attempts_organization_location_created_at_idx" ON "payment_attempts" USING btree ("organization_id","location_id","created_at");
--> statement-breakpoint
CREATE INDEX "payment_attempts_stripe_payment_intent_idx" ON "payment_attempts" USING btree ("stripe_payment_intent_id");
