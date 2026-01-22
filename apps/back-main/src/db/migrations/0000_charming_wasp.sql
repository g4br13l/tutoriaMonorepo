CREATE TABLE "circuit" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"salary" numeric(12, 2),
	"status_id" uuid NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	CONSTRAINT "unique_CircuitStatus" UNIQUE("title","status_id")
);
--> statement-breakpoint
CREATE TABLE "circuit_status" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"label" varchar(255) NOT NULL,
	"tags" text[] DEFAULT '{}',
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "circuit" ADD CONSTRAINT "circuit_status_id_circuit_status_id_fk" FOREIGN KEY ("status_id") REFERENCES "public"."circuit_status"("id") ON DELETE no action ON UPDATE no action;