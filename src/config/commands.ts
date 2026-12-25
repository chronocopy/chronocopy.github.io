/**
 * The command reference of the Docs page, written after `docs/commands.md` of the app (v1.3.1).
 * Text between backticks is shown as code.
 */

export interface Command {
  /** Anchor on the Docs page */
  id: string;
  name: string;
  usage: string;
  what: string;
  when: string;
  watch?: string;
  /** Every flag of the command, without the global ones */
  flags?: [flag: string, text: string][];
  /** Useful combinations, each with a few words about it */
  examples: [command: string, text: string][];
}

export interface Group {
  id: string;
  title: string;
  intro: string;
  commands: Command[];
}

export const GLOBAL_FLAGS: [string, string][] = [
  [
    '--config <FILE>',
    'Use another config file than `~/.config/chronocopy/config.toml`. Handy for a second setup, say one for a different NAS.'
  ],
  [
    '--no-mount',
    'Insist on an SMB share that is already mounted, and never connect by itself. If there is no such mount, the command stops.'
  ],
  [
    '--json',
    'Print the result as one JSON document on stdout, which is what scripts and AI assistants should read. Progress is not shown with it.'
  ],
  ['-h, --help', 'Show the help of the command you are asking about.'],
  ['-v, --version', 'Print the version, the commit and the target it was built for.']
];

export const EXIT_CODES: [string, string][] = [
  ['0', 'Everything succeeded.'],
  ['1', 'Something went wrong and nothing was changed.'],
  ['2', 'The command finished, but there were warnings.'],
  ['3', '`check` found data that is missing or damaged.'],
  ['4', 'A confirmation was needed and was not given.'],
  ['5', '`--max-age` was given and the newest snapshot is older than that, or there is none.']
];

const breakLock: [string, string] = [
  '--break-lock',
  'Clear a lock left behind by a crashed run. Look at `chronocopy ps` first, because a lock may well belong to a run that is still working.'
];

const exclude: [string, string] = [
  '--exclude <PATTERN>',
  'Leave these out, written as `<source>/<glob>` or as a real path. It can be given more than once.'
];

const state: [string, string][] = [
  [
    '--date <DATE>',
    'Which snapshot to look at: `2026-12-20` (the last one of that day), `2026-12-20T15:05`, a snapshot id, `latest`, or `~1` for the one before the newest. `ls` takes the newest when you leave it out. It cannot be combined with `--version`.'
  ],
  [
    '--version <~N>',
    "Choose by the history of each single file instead of by snapshot: `~0` is its newest version, `~1` the one before. Keep it in quotes, as in `'~1'`. It cannot be combined with `--date` or `--deleted`."
  ],
  ['--deleted', 'Look at the last kept version of files that have been deleted since. It cannot go with `--version`.']
];

export const GROUPS: Group[] = [
  {
    id: 'setup',
    title: 'Setting up',
    intro:
      'These are the commands you meet on the first evening, and then again whenever you add a folder. Only `repo init`, `repo speedtest` and `config check` with `--connect` need the NAS.',
    commands: [
      {
        id: 'config-init',
        name: 'config init',
        usage: 'chronocopy config init',
        what: 'Writes a starter config file and fills in the name of your Mac as `host`.',
        when: 'Once, right after installing. It never overwrites a file that exists, so running it twice does no harm.',
        watch:
          'The starter is an example. Its paths and retention settings are there to be edited, not to be trusted as they are.',
        examples: [
          ['chronocopy config init', 'Write the default file.'],
          ['chronocopy --config ~/work-nas.toml config init', 'Start a second setup in a file of its own.']
        ]
      },
      {
        id: 'config-path',
        name: 'config path',
        usage: 'chronocopy config path',
        what: 'Prints where the config file is.',
        when: 'When a script needs the path, or when you are no longer sure which file is in use.',
        examples: [['chronocopy config path', 'Show the path.']]
      },
      {
        id: 'config-edit',
        name: 'config edit',
        usage: 'chronocopy config edit [--editor <CMD>]',
        what: 'Opens the config file in an editor and checks it when you close it.',
        when: 'Whenever you add a source, a pattern or a limit. It saves you the separate `config check`.',
        flags: [['--editor <CMD>', 'Editor to use. Otherwise `$VISUAL`, then `$EDITOR`, then nano, mcedit or vi.']],
        examples: [
          ['chronocopy config edit', 'Edit in your usual editor.'],
          ['chronocopy config edit --editor "code --wait"', 'Edit in VS Code and check once the window is closed.']
        ]
      },
      {
        id: 'config-reveal',
        name: 'config reveal',
        usage: 'chronocopy config reveal',
        what: 'Shows the config file in Finder.',
        when: 'The file lives in a hidden folder, so this is the quick way to get to it with the mouse.',
        examples: [['chronocopy config reveal', 'Open a Finder window on the file.']]
      },
      {
        id: 'config-check',
        name: 'config check',
        usage: 'chronocopy config check [--connect]',
        what: 'Validates the config and prints what it resolves to.',
        when: 'After every change made by hand, and when a run fails and you want to rule the config out.',
        watch:
          'Before `repo init`, `--connect` reports that there is no repository. That is fine at this stage, since it shows that the connection itself works.',
        flags: [['--connect', 'Also connect to the NAS and check that the repository can be written.']],
        examples: [
          ['chronocopy config check', 'Check the file only.'],
          ['chronocopy config check --connect', 'Check the file and the way to the NAS.']
        ]
      },
      {
        id: 'config-evaluate',
        name: 'config evaluate',
        usage: 'chronocopy config evaluate [--level <N>]',
        what: 'Lists every file that your sources and patterns select, with sizes, as the next backup would see them, including the unchanged ones.',
        when: 'Before the first backup, and whenever the NAS fills up faster than you expected. It works without the NAS.',
        flags: [
          ['--level <N>', 'Add the files up by folder, N levels deep, instead of listing them. `0` shows only totals.']
        ],
        examples: [
          ['chronocopy config evaluate --level 1', 'Find the big folders of each source.'],
          ['chronocopy config evaluate --level 0', 'Totals only.'],
          ['chronocopy config evaluate', 'Every single file.']
        ]
      },
      {
        id: 'repo-init',
        name: 'repo init',
        usage: 'chronocopy repo init',
        what: 'Creates the repository on the NAS: a few ordinary folders and a small file describing them.',
        when: 'Exactly once per repository. Further Macs simply point at the same place.',
        watch:
          'The folder that will contain the repository has to exist already. A missing one usually means that the share is not mounted.',
        examples: [['chronocopy repo init', 'Create the repository named in the config.']]
      },
      {
        id: 'repo-speedtest',
        name: 'repo speedtest',
        usage: 'chronocopy repo speedtest [OPTIONS]',
        what: 'Measures how fast the NAS takes and gives back one large file and 1,000 small ones, and shows the two separately.',
        when: 'Right after `repo init`, when backups feel slower than they should, or when you want to compare values of `jobs`.',
        watch:
          'It writes real data to the NAS, so there has to be room for it, and the test files are deleted afterwards. No backup can run on this Mac meanwhile; a scheduled one that starts during the test fails as locked, and the next one runs as usual.',
        flags: [
          ['--size <SIZE>', 'Size of the large file, 100MB if not given. The small files always add up to the same.'],
          ['--count <N>', 'Rounds to run, from 1 to 8. The default is 2.'],
          breakLock,
          ['--no-progress', 'Do not print the progress while it runs.']
        ],
        examples: [
          ['chronocopy repo speedtest', 'The ordinary test.'],
          ['chronocopy repo speedtest --size 1GB --count 4', 'A longer and steadier one.'],
          ['chronocopy repo speedtest --json', 'For keeping the numbers, or comparing them in a script.']
        ]
      },
      {
        id: 'completions',
        name: 'completions',
        usage: 'chronocopy completions <SHELL>',
        what: 'Prints the script that lets your shell complete commands and flags with Tab, for `zsh`, `bash`, `fish`, `elvish` or `powershell`.',
        when: 'Only if you installed chronocopy without Homebrew, which otherwise sets this up for you. Write the script again after an upgrade.',
        examples: [
          [
            'chronocopy completions zsh > ~/.oh-my-zsh/custom/completions/_chronocopy',
            'For oh-my-zsh, once that folder exists.'
          ],
          ['chronocopy completions fish > ~/.config/fish/completions/chronocopy.fish', 'For fish.']
        ]
      }
    ]
  },
  {
    id: 'backing-up',
    title: 'Backing up',
    intro: 'The everyday part, and the two commands that tell you where you stand without changing anything.',
    commands: [
      {
        id: 'backup',
        name: 'backup',
        usage: 'chronocopy backup [OPTIONS]',
        what: 'Copies new and changed files and writes a snapshot. If nothing changed, no snapshot is written.',
        when: 'By hand in the first days, or whenever you want to be sure before something risky. Afterwards the schedule runs it for you.',
        watch:
          'Ctrl-C once finishes the files in progress and stops without a snapshot; twice quits immediately. A missing or suddenly empty source folder is skipped with a warning and its last backup is kept.',
        flags: [
          ['--dry-run', 'Show what would happen and change nothing, the same as `diff`.'],
          [
            '--rehash',
            'Read every file instead of trusting size and modification time. Slower, and useful when you doubt them.'
          ],
          ['--strict', 'Fail if a source folder is missing or unreadable, instead of warning and going on.'],
          breakLock,
          ['--no-progress', 'Do not print the percentage and each file while it runs.'],
          ['--timestamp', 'Print the start time first and show no progress, which suits log files.'],
          [
            '--maintain [<HOUR>]',
            'Afterwards run `compress` once a day and `cleanup` once a week, from this hour on (9 if none is given). Both delete without asking. It needs `--timestamp` and cannot be used with `--dry-run`.'
          ]
        ],
        examples: [
          ['chronocopy backup', 'The ordinary run.'],
          ['chronocopy backup --rehash --strict', 'A thorough run that fails loudly if a folder is missing.'],
          ['chronocopy backup --timestamp --maintain 13', 'What a scheduler would run, tidying from 13:00 on.']
        ]
      },
      {
        id: 'diff',
        name: 'diff',
        usage: 'chronocopy diff [--rehash] [--strict]',
        what: 'Shows what the next backup would copy, and how many bytes that is, without changing anything.',
        when: 'Before the first backup, after changing patterns, or simply out of curiosity about what you touched today.',
        flags: [
          ['--rehash', 'Read every file instead of trusting size and modification time.'],
          ['--strict', 'Fail if a source folder is missing or unreadable.']
        ],
        examples: [
          ['chronocopy diff', 'What has changed since the last snapshot.'],
          ['chronocopy diff --rehash', 'Compare by content.']
        ]
      },
      {
        id: 'status',
        name: 'status',
        usage: 'chronocopy status [--max-age <DURATION>]',
        what: 'Compares the size of your folders with what is stored on the NAS. The last line tells you about the schedule.',
        when: 'When you wonder how much room the backup takes, or whether it is still running.',
        watch:
          'A backup that finds nothing to change writes no snapshot, so choose an age longer than your longest quiet stretch.',
        flags: [
          ['--max-age <DURATION>', 'Exit with code 5 if the newest snapshot is older than this, such as `26h` or `2d`.']
        ],
        examples: [
          ['chronocopy status', 'Sizes and schedule.'],
          ['chronocopy status --max-age 2d --json', 'For monitoring from a script.']
        ]
      }
    ]
  },
  {
    id: 'restoring',
    title: 'Looking around and restoring',
    intro:
      'Files are chosen with a `<source>/<glob>` pattern, or by their real path if they sit inside one of your sources, such as `~/Documents/budget.xlsx`. Naming a folder means everything below it, and patterns belong in quotes so that your shell leaves them alone. A pattern that matches no file is named in a warning, even when another one matches, and a path in your home folder that no source holds is an error.',
    commands: [
      {
        id: 'snapshots',
        name: 'snapshots',
        usage: 'chronocopy snapshots [--max-age <DURATION>]',
        what: 'Lists the snapshots of this Mac.',
        when: 'To find the day, or the hour, you want to go back to. It reads only the manifests, so it is much quicker than `status`.',
        flags: [['--max-age <DURATION>', 'Exit with code 5 if the newest snapshot is older than this.']],
        examples: [
          ['chronocopy snapshots', 'The whole list.'],
          ['chronocopy snapshots --max-age 26h', 'Is the last one recent enough?']
        ]
      },
      {
        id: 'ls',
        name: 'ls',
        usage: 'chronocopy ls [OPTIONS] [PATTERNS]...',
        what: 'Lists files as they were at a date.',
        when: 'When you want to see what was there before you decide what to bring back.',
        flags: [
          ...state,
          [
            '--level <N>',
            'Add the files up by folder, N levels deep, instead of listing them. `0` shows only totals. It goes well with `--deleted`.'
          ],
          exclude
        ],
        examples: [
          ['chronocopy ls --level 1', 'Which folders take up the room in the newest snapshot.'],
          ['chronocopy ls --deleted --level 2', 'The same question about the deleted files that are still kept.'],
          ["chronocopy ls --date 2026-12-01 'docs/reports'", 'A folder as it was that day.'],
          ['chronocopy ls --deleted', 'Everything deleted that is still kept.'],
          ["chronocopy ls --version '~1' 'docs/*.xlsx'", 'The previous version of each spreadsheet.'],
          ["chronocopy ls --date latest 'dev/**' --exclude 'dev/**/*.log'", 'Newest state without the logs.']
        ]
      },
      {
        id: 'versions',
        name: 'versions',
        usage: 'chronocopy versions [OPTIONS] <PATTERNS>...',
        what: 'Shows when the matching files changed.',
        when: 'When you know which file you mean but not on which day it went wrong.',
        flags: [
          ['--all', 'Also list the snapshots in which nothing changed.'],
          ['--since <DATE>', 'Only from this date on.'],
          exclude
        ],
        examples: [
          ["chronocopy versions 'docs/budget.xlsx'", 'The history of one file.'],
          ['chronocopy versions ~/Documents/budget.xlsx', 'The same file, by its real path.'],
          ["chronocopy versions '*/**/budget.xlsx'", 'Find it wherever it is.'],
          [
            "chronocopy versions --since 2026-12-01 'dev/project/src' --all",
            'A folder over a period, snapshot by snapshot.'
          ]
        ]
      },
      {
        id: 'changes',
        name: 'changes',
        usage: 'chronocopy changes [OPTIONS] [PATTERNS]...',
        what: 'Lists what was added, changed, deleted or is no longer backed up between two snapshots. Without options you get what the last backup did.',
        when: 'When you are curious what a run actually picked up, or when something seems different and you want to see what moved between two days.',
        watch:
          'Only a change of content counts, not new permissions or a new time. A backup that finds nothing writes no snapshot, so what you see by default may be older than the last run, and with a single snapshot everything counts as added.',
        flags: [
          [
            '--from <DATE>',
            'The older snapshot: `2026-12-20` (the last one of that day), `2026-12-20T15:05`, a snapshot id, `latest`, or `~N` counted from the newest. Without it you get the one before `--to`.'
          ],
          ['--to <DATE>', 'The newer snapshot, written in the same ways. Without it you get the newest.'],
          exclude
        ],
        examples: [
          ['chronocopy changes', 'What the last backup did.'],
          ["chronocopy changes --from 2026-12-01 --to 2026-12-20 'docs/reports'", 'One folder between two days.'],
          ["chronocopy changes --from '~5'", 'Everything across the last five snapshots, in one list.'],
          ['chronocopy changes ~/Development/project', 'What the last backup did in one project.'],
          ["chronocopy changes --exclude 'dev/**/*.log'", 'The last backup without the noise of the logs.']
        ]
      },
      {
        id: 'restore',
        name: 'restore',
        usage: 'chronocopy restore [OPTIONS] --to <DIR> [PATTERNS]...',
        what: 'Copies files as they were into a folder you name, laid out as `<folder>/<source>/<path>`. Without a pattern you get everything.',
        when: 'Whenever you want something back. You can always restore somewhere else, so nothing you have today is put at risk.',
        watch:
          "You have to say which state you want, with `--date`, `--version` or `--deleted`, and zsh needs the quotes around `'~1'`, since it reads a bare `~1` as a folder of its own. The target may not be a backed-up folder or the repository. Files already in the target are left alone unless you say `--overwrite`. Large files exist only as their latest copy, whatever date you ask for.",
        flags: [
          ['--to <DIR>', 'The target folder. It is required.'],
          ...state,
          ['--overwrite', 'Replace files that already exist in the target folder.'],
          ['--dry-run', 'List what would be restored, with its total size, and write nothing.'],
          ['--no-progress', 'Do not print the percentage and each file while it runs.'],
          exclude
        ],
        examples: [
          ["chronocopy restore --date 2026-12-01 --to ~/Restore 'docs/reports'", 'A folder as it was on a day.'],
          ["chronocopy restore --version '~1' --to ~/Restore 'docs/budget.xlsx'", 'The version before the newest.'],
          [
            'chronocopy restore --date latest --to ~/Restore ~/Documents/budget.xlsx',
            'One file, named by its real path.'
          ],
          ["chronocopy restore --deleted --to ~/Restore 'docs/old'", 'Bring deleted files back.'],
          ["chronocopy restore --date latest --to ~/Restore 'docs/**/*.pdf' --dry-run", 'Preview every PDF first.'],
          ['chronocopy restore --date latest --to ~/Restore --overwrite', 'Everything, refreshing an earlier restore.']
        ]
      },
      {
        id: 'ui',
        name: 'ui',
        usage: 'chronocopy ui',
        what: 'Opens a full-screen window in the terminal to browse snapshots and file versions, restore, see the status, run `diff`, `backup` and `check`, and read the log.',
        when: 'When you would rather look around than type paths.',
        watch:
          'Move with the arrows or `j` and `k`, switch panels with `Tab`, restore with `r`, list every key with `?`, stop a command with `Esc` and leave with `q`. `cleanup`, `compress` and `purge` are not in it.',
        examples: [['chronocopy ui', 'Open the window. It needs a real terminal.']]
      }
    ]
  },
  {
    id: 'scheduling',
    title: 'Running it automatically',
    intro: 'The schedule is a launchd agent of your own user, so it runs while you are logged in.',
    commands: [
      {
        id: 'schedule-install',
        name: 'schedule install',
        usage: 'chronocopy schedule install [OPTIONS]',
        what: 'Writes and loads the agent that runs `backup` regularly. Installing again replaces it.',
        when: 'Once your manual backups look right, and again after every upgrade or after moving the program or the config.',
        watch:
          'Give `--maintain` again each time, or it is switched off. With `--every` the hour cannot be later than the last run of a day, so `--every 24`, which runs at midnight, needs `--maintain 0`.',
        flags: [
          ['--every <N>', 'Hours between runs: 1, 2, 3, 4, 6, 8, 12 or 24. The default is 1.'],
          [
            '--maintain [<HOUR>]',
            'Also run `compress` once a day and `cleanup` once a week, from this hour on (9 if none is given). Both delete without asking.'
          ],
          ['--dry-run', 'Show the agent file without installing it.']
        ],
        examples: [
          ['chronocopy schedule install', 'Every hour.'],
          ['chronocopy schedule install --every 4', 'Every four hours.'],
          ['chronocopy schedule install --maintain 13', 'Hourly, and tidy up from 13:00 on.'],
          ['chronocopy schedule install --every 4 --dry-run', 'Look before installing.']
        ]
      },
      {
        id: 'schedule-uninstall',
        name: 'schedule uninstall',
        usage: 'chronocopy schedule uninstall',
        what: 'Unloads and removes the agent. Your backups stay where they are.',
        when: 'When you stop using the schedule, or before removing chronocopy.',
        examples: [['chronocopy schedule uninstall', 'Stop the automatic runs.']]
      },
      {
        id: 'schedule-status',
        name: 'schedule status',
        usage: 'chronocopy schedule status',
        what: 'Says whether the agent file exists and whether launchd has it loaded.',
        when: 'When you are not sure the schedule is still in place. It also warns if the program was replaced since the install.',
        examples: [['chronocopy schedule status', 'Is it installed and loaded?']]
      },
      {
        id: 'schedule-log',
        name: 'schedule log',
        usage: 'chronocopy schedule log [OPTIONS]',
        what: 'Shows the output of the scheduled runs, the newest 5 by default, from `~/Library/Logs/chronocopy.log`.',
        when: 'Every once in a while, and first of all when a backup you expected is not there.',
        flags: [
          ['-n, --runs <N>', 'Show the newest N runs. Not together with `--all`.'],
          ['--all', 'Show every run.'],
          ['--failed', 'Only the runs that ended in an error.'],
          ['--follow', 'Keep printing new output until you interrupt it. Not together with `--all` or `--failed`.']
        ],
        examples: [
          ['chronocopy schedule log --failed', 'What went wrong lately.'],
          ['chronocopy schedule log -n 20', 'The last twenty runs.'],
          ['chronocopy schedule log --all --failed', 'Every failure there is in the log.'],
          ['chronocopy schedule log --follow', 'Watch the next run arrive.']
        ]
      }
    ]
  },
  {
    id: 'maintenance',
    title: 'Looking after the repository',
    intro:
      'Only `cleanup`, `compress` and `purge` delete anything on the NAS, and each of them can show its plan first. Please note that `cleanup` and `compress` do not ask for confirmation in a terminal; only `purge` does. Run them with `--dry-run` first.',
    commands: [
      {
        id: 'check',
        name: 'check',
        usage: 'chronocopy check [--quick] [--no-progress]',
        what: 'Reads the stored files back and reports the missing and the damaged ones.',
        when: 'A few times in the first days, then every now and then, and after any trouble with the NAS.',
        watch:
          '`backup` does not repair what `check` finds. Delete the damaged file on the NAS and run `chronocopy backup --rehash`.',
        flags: [
          ['--quick', 'Only check that each file exists and has the right size. Much faster.'],
          ['--no-progress', 'Do not print the percentage and each file while it runs.']
        ],
        examples: [
          ['chronocopy check', 'Full verification.'],
          ['chronocopy check --quick', 'A fast look.'],
          ['chronocopy check --json --no-progress', 'For a script; exit code 3 means damage.']
        ]
      },
      {
        id: 'cleanup',
        name: 'cleanup',
        usage: 'chronocopy cleanup [OPTIONS]',
        what: 'Deletes history of this Mac that is older than the retention period.',
        when: 'When the NAS needs room. Every date inside the period stays restorable and the newest snapshot is never removed.',
        watch: 'What it deletes is gone for good, and in a terminal it does not ask before doing it.',
        flags: [
          ['--keep-days <N>', 'Days of history to keep, instead of `retention.keep_days`.'],
          ['--dry-run', 'Show what would be removed and change nothing.'],
          ['--yes', 'Needed when there is no terminal, for instance in a script.'],
          [
            '--sweep',
            'Also remove the files left by interrupted runs. It lists the whole repository, which can take minutes.'
          ],
          breakLock
        ],
        examples: [
          ['chronocopy cleanup --dry-run', 'Always look first.'],
          ['chronocopy cleanup --keep-days 60', 'Keep two months this time.'],
          ['chronocopy cleanup --sweep --dry-run', 'Include the leftovers of interrupted runs.'],
          ['chronocopy cleanup --yes --json', 'Unattended.']
        ]
      },
      {
        id: 'compress',
        name: 'compress',
        usage: 'chronocopy compress [OPTIONS]',
        what: 'Keeps every snapshot of recent days and only the last one of each older day.',
        when: 'When the hourly list has grown long and last month’s hours no longer matter to you.',
        watch:
          'A version that existed only during an older day is deleted, and the `~N` numbers change. In a terminal it does not ask.',
        flags: [
          [
            '--after-days <N>',
            'Days before today that keep every snapshot, instead of `retention.compress_after_days`.'
          ],
          ['--dry-run', 'List the files that would lose a version and change nothing.'],
          ['--yes', 'Needed when there is no terminal.'],
          breakLock
        ],
        examples: [
          ['chronocopy compress --after-days 7 --dry-run', 'See what a week of detail would cost.'],
          ['chronocopy compress --after-days 7', 'Do it.'],
          ['chronocopy compress --yes --json', 'Unattended, with the config setting.']
        ]
      },
      {
        id: 'purge',
        name: 'purge',
        usage: 'chronocopy purge [OPTIONS] <PATTERNS>...',
        what: 'Removes the matching files from every snapshot of this Mac.',
        when: 'When something should never have been backed up, such as a pile of logs or a folder of secrets.',
        watch:
          'It asks you to type `purge`. If the files are still in your folders, exclude them in the config too, or the next backup copies them again.',
        flags: [
          ['--exclude <PATTERN>', 'Keep these, as `<source>/<glob>` or a real path.'],
          ['--dry-run', 'Show what would be removed and change nothing.'],
          ['--yes', 'Do not ask for confirmation; needed when there is no terminal.'],
          breakLock
        ],
        examples: [
          ["chronocopy purge 'dev/**/*.log' --dry-run", 'Look at the list first.'],
          ['chronocopy purge ~/Documents/secrets --dry-run', 'A folder named by its real path.'],
          ["chronocopy purge 'dev/**/*.log' --exclude 'dev/keep/**'", 'Remove logs but keep one folder of them.']
        ]
      },
      {
        id: 'ps',
        name: 'ps',
        usage: 'chronocopy ps',
        what: 'Shows the other chronocopy runs on this Mac and the locks on the NAS, including those of other computers.',
        when: 'When you hear the NAS working and wonder why, or before using `--break-lock`.',
        watch: 'A `check`, `diff`, `status` or `restore` on another computer takes no lock, so it does not appear.',
        examples: [['chronocopy ps', 'Who is busy?']]
      }
    ]
  },
  {
    id: 'help-and-ai',
    title: 'Help and AI assistants',
    intro: 'Two ways to get the reference, one for people and one for machines.',
    commands: [
      {
        id: 'llm-guide',
        name: 'llm-guide',
        usage: 'chronocopy llm-guide [--json-formats]',
        what: 'Prints the reference for AI agents. The formats of the `--json` documents are not part of it, which keeps it short, and you get them with a flag of their own.',
        when: 'Tell your assistant to read it first, so that it does not have to guess at switches.',
        flags: [['--json-formats', 'Print the formats of the `--json` documents instead.']],
        examples: [
          ['chronocopy llm-guide', 'The reference on stdout.'],
          ['chronocopy llm-guide --json-formats', 'For whoever writes a script around the JSON.']
        ]
      },
      {
        id: 'help',
        name: 'help',
        usage: 'chronocopy help [--all] [COMMAND]...',
        what: 'Prints the help of a command.',
        when: 'Whenever this page is not at hand.',
        flags: [['--all', 'Print the help of every command at once.']],
        examples: [
          ['chronocopy help restore', 'Help for one command.'],
          ['chronocopy help schedule install', 'Help for a subcommand.'],
          ['chronocopy help --all', 'Everything.']
        ]
      }
    ]
  }
];
