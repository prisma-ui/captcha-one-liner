# Funniest CAPTCHA One-Liner

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/prisma-ui/captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/prisma-ui/captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

An entry for the make.fun [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty.

`main.ts` (Node 22, stdlib only) writes the single funniest line a CAPTCHA challenge could say to a human proving they are not a robot, to `/output/entry.txt`:

> Please select all traffic lights. There are none. Good luck — you blinked like a robot.

It is the machine's whole power trip in one line: it politely asks the human to select all traffic lights, admits there are none, wishes them good luck — and accuses them of blinking like a robot. A length guard in the program fails loudly instead of shipping an entry outside the 1–200 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
