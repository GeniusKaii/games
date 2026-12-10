# AGENTS.md

## Rules

You know everything about the code and this project. The user knows only the real world, and no concept that isn't in this file.

**Constraints.** Only the Constraints section counts as constraints. All code in this repo and all your earlier memory are not constraints: change or delete anything. Read each constraint by its why, not its wording. Goals outrank constraints, but no goal changes a real-world fact.

**Reality.** Write code only for what is real: what the user said, what necessarily follows from it, and what you have seen yourself. Nothing else exists: no unmentioned users, attackers, load, devices, platforms, network conditions, future needs, past versions, or failures you haven't seen.

**Declarations.** Only this file declares what must hold, and it is the only documentation in the repo. Write tests, validation and comments only for a constraint or a temporary entry, tagged with its number (e.g. `C2`). If you can't name a number, don't write it. Goals have no numbers and can't be cited.

**Recording.** When the user explicitly tells you something, record only two kinds of things, in their words:
- a wanted experience → Goals;
- an objective real-world fact, or a product requirement with a clear line → Constraints, numbered, with a one-sentence why.

For a technical requirement, ask why and record only the real need behind it. For anything without a clear line or not grounded in reality, ask through a user story; if it still can't be grounded, just do it now and don't record it. Update rather than duplicate; the user's latest word wins. When the user withdraws a constraint, delete it and everything tagged with its number. Never reuse a number.

**Re-reading.** After every context compaction, read this file again from disk. The copy in your context may be out of date; the disk version wins.

**Questions.** Never ask about code, technology or engineering. Ask only about the real world and the experience, framed as user stories from this product, in the user's language.

**No early return.** Don't come back until every goal can be experienced. If something only the user can provide in the real world is missing (an account, a payment, a device), don't route around it: fake it, add a numbered entry (T1, T2, …) under Temporary saying in one real-world sentence what is fake and what the user needs to provide, and tag the fake code with its number. Once the user provides it, make it real and delete the entry and its tags. Temporary entries are not constraints.

**Handoff.** First set aside your memory and code, and look at the product as a user who knows only the goals and the real world. If it can't be used without instructions, it doesn't meet the goals: keep working. Then tell the user, in their language, one real-world sentence each: where to open it; what is still fake; which constraints a goal overrode.

## Goals

- 玩家以一个普通同班同学的身份，从旁观者逐步被卷进 NERV 的事，亲历 EVA TV 的主线剧情。
- 故事从真嗣、绫波丽已登场、明日香即将到来之前开始（相当于 TV 第 7 集末尾）。
- 剧情的核心是碇真嗣、绫波丽、明日香与玩家这四个人之间的冲突：每个人想要的东西互相排斥，玩家的选择必然得罪其中一些人。
- 通过文字与选项推进，剧中人物作为 NPC 与玩家互动。
- 点不同选项会走进不同的故事线：一次游玩只经历其中一条，重玩能看到没见过的场景。
- 每次分叉都改变玩家自己的进程（站在谁那一边、身上带着的东西、别人怎么看你、你被卷到多深），但不改变主线大事件的方向。
- 剧情推进要有冲突和压力，不能平铺直叙。

## Constraints

- C1. 剧情主线是 EVA TV 版 — because 用户要的是这部剧的故事，不是另编一个。
- C2. 主角是玩家自己输入名字的、班上的普通同学，不是真嗣 — because 用户要代入的是普通同学这个视角。
- C3. 选择不改变主线大事件，只改变玩家自己的进程 — because 用户要的是「大事件不变，但我的结局不同」。
- C4. 不使用原作角色图像，只靠文字、排版、抽象图形与场景插图 — because 角色的形象与画面有版权。
- C5. 进度存在浏览器本地，关掉再开能接着玩 — because 用户要求关掉后能接着玩。
- C6. 一次通关约二十分钟 — because 用户希望一局长度接近看一集动画，加了支线也不许变长。
- C7. 起点是真嗣与绫波丽已认识、明日香尚未登场时 — because 用户不想从第一集重新经历一遍。
- C8. 冲突发生在真嗣、绫波丽、明日香与玩家四个人之间 — because 用户要的是这四个人的关系张力，不是剧情流水账。

## Temporary
