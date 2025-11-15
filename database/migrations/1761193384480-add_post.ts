import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPost1761193384480 implements MigrationInterface {
    name = 'AddPost1761193384480'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "proyecto"."posts" ("id" SERIAL NOT NULL, "title" character varying(255) NOT NULL, "content" text NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "userId" integer, CONSTRAINT "PK_2829ac61eff60fcec60d7274b9e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "proyecto"."users" ADD "role" character varying(255) NOT NULL DEFAULT 'user'`);
        await queryRunner.query(`COMMENT ON COLUMN "proyecto"."users"."role" IS 'rol de la cuenta'`);
        await queryRunner.query(`ALTER TABLE "proyecto"."posts" ADD CONSTRAINT "FK_ae05faaa55c866130abef6e1fee" FOREIGN KEY ("userId") REFERENCES "proyecto"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "proyecto"."posts" DROP CONSTRAINT "FK_ae05faaa55c866130abef6e1fee"`);
        await queryRunner.query(`COMMENT ON COLUMN "proyecto"."users"."role" IS 'rol de la cuenta'`);
        await queryRunner.query(`ALTER TABLE "proyecto"."users" DROP COLUMN "role"`);
        await queryRunner.query(`DROP TABLE "proyecto"."posts"`);
    }

}
