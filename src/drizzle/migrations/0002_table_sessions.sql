CREATE TYPE "public"."table_session_status" AS ENUM('free', 'ordering', 'waiting_payment', 'partially_paid', 'paid', 'needs_staff', 'closed');
--> statement-breakpoint
CREATE TABLE "table_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" uuid NOT NULL,
	"location_id" uuid NOT NULL,
	"table_id" uuid,
	"status" "table_session_status" DEFAULT 'ordering' NOT NULL,
	"subtotal_amount" integer DEFAULT 0 NOT NULL,
	"service_charge_amount" integer DEFAULT 0 NOT NULL,
	"tip_amount" integer DEFAULT 0 NOT NULL,
	"total_amount" integer DEFAULT 0 NOT NULL,
	"paid_amount" integer DEFAULT 0 NOT NULL,
	"remaining_amount" integer DEFAULT 0 NOT NULL,
	"opened_at" timestamp DEFAULT now() NOT NULL,
	"closed_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "guest_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"table_session_id" uuid NOT NULL,
	"label" text,
	"device_fingerprint_hash" text,
	"joined_at" timestamp DEFAULT now() NOT NULL,
	"last_seen_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "table_status_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"table_session_id" uuid NOT NULL,
	"table_id" uuid,
	"from_status" "table_session_status",
	"to_status" "table_session_status" NOT NULL,
	"reason" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "table_session_id" uuid;
--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "table_session_id" uuid;
--> statement-breakpoint
ALTER TABLE "table_sessions" ADD CONSTRAINT "table_sessions_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "table_sessions" ADD CONSTRAINT "table_sessions_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "table_sessions" ADD CONSTRAINT "table_sessions_table_id_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."tables"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "guest_sessions" ADD CONSTRAINT "guest_sessions_table_session_id_table_sessions_id_fk" FOREIGN KEY ("table_session_id") REFERENCES "public"."table_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "table_status_events" ADD CONSTRAINT "table_status_events_table_session_id_table_sessions_id_fk" FOREIGN KEY ("table_session_id") REFERENCES "public"."table_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "table_status_events" ADD CONSTRAINT "table_status_events_table_id_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."tables"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_table_session_id_table_sessions_id_fk" FOREIGN KEY ("table_session_id") REFERENCES "public"."table_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_table_session_id_table_sessions_id_fk" FOREIGN KEY ("table_session_id") REFERENCES "public"."table_sessions"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
CREATE INDEX "table_sessions_location_table_status_idx" ON "table_sessions" USING btree ("location_id","table_id","status");
--> statement-breakpoint
CREATE INDEX "table_sessions_location_opened_at_idx" ON "table_sessions" USING btree ("location_id","opened_at");
--> statement-breakpoint
CREATE INDEX "table_sessions_organization_status_idx" ON "table_sessions" USING btree ("organization_id","status");
--> statement-breakpoint
CREATE UNIQUE INDEX "table_sessions_one_active_table_idx" ON "table_sessions" USING btree ("location_id","table_id") WHERE "table_id" IS NOT NULL AND "status" IN ('ordering', 'waiting_payment', 'partially_paid', 'needs_staff');
--> statement-breakpoint
CREATE INDEX "guest_sessions_table_session_idx" ON "guest_sessions" USING btree ("table_session_id");
--> statement-breakpoint
CREATE INDEX "table_status_events_table_session_created_at_idx" ON "table_status_events" USING btree ("table_session_id","created_at");
--> statement-breakpoint
CREATE INDEX "table_status_events_table_created_at_idx" ON "table_status_events" USING btree ("table_id","created_at");
--> statement-breakpoint
CREATE INDEX "orders_table_session_idx" ON "orders" USING btree ("table_session_id");
--> statement-breakpoint
CREATE INDEX "orders_location_table_created_at_idx" ON "orders" USING btree ("location_id","table_id","created_at");
--> statement-breakpoint
CREATE INDEX "payments_table_session_idx" ON "payments" USING btree ("table_session_id");
