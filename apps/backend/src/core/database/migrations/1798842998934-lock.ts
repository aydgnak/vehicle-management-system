import { MigrationInterface, QueryRunner } from "typeorm";

export class Lock1798842998934 implements MigrationInterface {
    name = 'Lock1798842998934'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "lock" ("key" text NOT NULL, "owner" text, "fencingToken" bigint NOT NULL, "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL, CONSTRAINT "PK_e4c60298a617b28e9ee84643aa3" PRIMARY KEY ("key"))`);
        await queryRunner.query(`CREATE SEQUENCE "lock_fencing_token_seq" OWNED BY "lock"."fencingToken"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "lock"`);
    }
}