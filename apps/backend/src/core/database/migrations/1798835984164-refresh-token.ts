import { MigrationInterface, QueryRunner } from "typeorm";

export class RefreshToken1798835984164 implements MigrationInterface {
    name = 'RefreshToken1798835984164'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "refresh-token" ("id" text NOT NULL, "familyId" text NOT NULL, "userId" uuid NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL, "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL, "familyExpiresAt" TIMESTAMP WITH TIME ZONE NOT NULL, "usedAt" TIMESTAMP WITH TIME ZONE, "revoked" boolean NOT NULL DEFAULT false, "claims" jsonb, CONSTRAINT "PK_62793706ec70c44e0bb5f448923" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "refresh_token_family_expires_at_idx" ON "refresh-token"  ("familyExpiresAt") `);
        await queryRunner.query(`CREATE INDEX "refresh_token_user_id_idx" ON "refresh-token"  ("userId") `);
        await queryRunner.query(`CREATE INDEX "refresh_token_family_id_idx" ON "refresh-token"  ("familyId") `);
        await queryRunner.query(`ALTER TABLE "refresh-token" ADD CONSTRAINT "FK_980388a8baa20f67d6610a1afd3" FOREIGN KEY ("userId") REFERENCES "user"("uuid") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "refresh-token" DROP CONSTRAINT "FK_980388a8baa20f67d6610a1afd3"`);
        await queryRunner.query(`DROP INDEX "public"."refresh_token_family_id_idx"`);
        await queryRunner.query(`DROP INDEX "public"."refresh_token_user_id_idx"`);
        await queryRunner.query(`DROP INDEX "public"."refresh_token_family_expires_at_idx"`);
        await queryRunner.query(`DROP TABLE "refresh-token"`);
    }

}
