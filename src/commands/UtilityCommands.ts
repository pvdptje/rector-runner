import { BaseRectorCommand } from './BaseRectorCommand';

export class ListRulesCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        return `vendor/bin/rector list-rules`;
    }
}