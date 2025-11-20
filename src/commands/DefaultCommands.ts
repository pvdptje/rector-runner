import { BaseRectorCommand } from './BaseRectorCommand';

export class ProcessCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        return `vendor/bin/rector process`;
    }
}

export class DryRunCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        return `vendor/bin/rector process --dry-run`;
    }
}