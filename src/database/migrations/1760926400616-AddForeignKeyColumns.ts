import { MigrationInterface, QueryRunner } from "typeorm";

export class AddForeignKeyColumns1760926400616 implements MigrationInterface {
    name = 'AddForeignKeyColumns1760926400616'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`card\` DROP FOREIGN KEY \`FK_673081effbabe22d74757339c60\``);
        await queryRunner.query(`ALTER TABLE \`card\` DROP COLUMN \`deckId\``);
        await queryRunner.query(`ALTER TABLE \`card\` ADD \`deckId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`deck\` DROP FOREIGN KEY \`FK_09e8a376bab70b9737c839b2e24\``);
        await queryRunner.query(`ALTER TABLE \`deck\` DROP COLUMN \`userId\``);
        await queryRunner.query(`ALTER TABLE \`deck\` ADD \`userId\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`card\` ADD CONSTRAINT \`FK_673081effbabe22d74757339c60\` FOREIGN KEY (\`deckId\`) REFERENCES \`deck\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`deck\` ADD CONSTRAINT \`FK_09e8a376bab70b9737c839b2e24\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`deck\` DROP FOREIGN KEY \`FK_09e8a376bab70b9737c839b2e24\``);
        await queryRunner.query(`ALTER TABLE \`card\` DROP FOREIGN KEY \`FK_673081effbabe22d74757339c60\``);
        await queryRunner.query(`ALTER TABLE \`deck\` DROP COLUMN \`userId\``);
        await queryRunner.query(`ALTER TABLE \`deck\` ADD \`userId\` varchar(36) NULL`);
        await queryRunner.query(`ALTER TABLE \`deck\` ADD CONSTRAINT \`FK_09e8a376bab70b9737c839b2e24\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`card\` DROP COLUMN \`deckId\``);
        await queryRunner.query(`ALTER TABLE \`card\` ADD \`deckId\` varchar(36) NULL`);
        await queryRunner.query(`ALTER TABLE \`card\` ADD CONSTRAINT \`FK_673081effbabe22d74757339c60\` FOREIGN KEY (\`deckId\`) REFERENCES \`deck\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
