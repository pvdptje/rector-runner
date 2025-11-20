import { BaseRectorCommand } from './BaseRectorCommand';

export class ProcessFileCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        return `./vendor/bin/rector process "${filePath}"`;
    }
}

export class DryRunFileCommand extends BaseRectorCommand {
    protected buildRectorCommand(filePath: string): string {
        return `./vendor/bin/rector process "${filePath}" --dry-run`;
    }
}