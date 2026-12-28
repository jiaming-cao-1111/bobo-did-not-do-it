// 中英切换。源文字都是中文，显示时用 tr() 查这张表；{0} {1} 是填进去的内容。
// 加了新台词请在这里补一句英文，再跑 node tools/check-i18n.js，它会列出漏掉的。
globalThis.LANG = 'zh';
const EN = {
// ---- 画面和按钮 ----
'不是啵啵干的': "Bobo Didn't Do It", '标题画面': 'Title screen', '啵啵蹲在柜子上，把杯子推了下去。': 'Bobo sits on a cabinet and pushes a cup off the edge.',
'开始': 'Start', '继续第 {0} 关': 'Continue level {0}', '选关': 'Levels', '设定': 'Settings', '‹ 标题': '‹ Title', '‹ 选关': '‹ Levels',
'▶ 看片头': '▶ Watch intro', '上一章': 'Previous chapter', '下一章': 'Next chapter', '选择关卡': 'Choose a level', '重看监控录像': 'Rewatch the footage',
'游戏房间。用方向键移动啵啵。': 'The game room. Move Bobo with the arrow keys.', '过关': 'Level cleared', 'CJM 看着装睡的啵啵': 'CJM looks at Bobo, who is pretending to sleep',
'再捣一次': 'Do it again', '下一关': 'Next level', '撤销': 'Undo', '重来': 'Restart', '等一下': 'Wait', '提示': 'Hint',
'CJM 的头像': 'Portrait of CJM', 'CJM 留给啵啵的字条': "CJM's note to Bobo", '杯子没碎': 'cups intact', '已走步数': 'steps taken', '步内三个爪印': 'steps for 3 paws',
'键盘：方向键或 WASD 移动，Z 撤销，R 重来，空格等一下。触屏：在房间里滑动，不松手能连着走，也可以点啵啵的旁边。': 'Keyboard: arrows or WASD to move, Z to undo, R to restart, Space to wait. Touch: swipe in the room, keep your finger down to keep walking, or tap next to Bobo.',
'语言': 'Language', '声音': 'Sound', '新画风': 'New art style', '光影更细的新版画面，随时能换回来。': 'Richer light and detail. Switch back any time.', '咪的第六感': "Cat's sixth sense", '走进死路时，啵啵会有种不祥的预感。': 'Bobo gets a bad feeling when you walk into a dead end.',
'解锁全部关卡': 'Unlock all levels', '不用按顺序，每一关都能直接玩。': 'Play any level, in any order.',
'重开存档': 'Reset progress', '所有通关进度和爪印都会清空，找不回来。确定重开吗？': 'This erases all your progress and paw prints for good. Start over?', '算了': 'Never mind', '清空重开': 'Erase it all', '好了': 'Done',
'跳过': 'Skip', '监控录像': 'Camera footage',
// ---- 章节 ----
'第一章': 'Chapter 1', '第二章': 'Chapter 2', '第三章': 'Chapter 3', '第四章': 'Chapter 4', '第五章': 'Chapter 5', '第六章': 'Chapter 6', '番外': 'Bonus Chapter', '？？？': '???',
'初犯': 'First Offense', '惯犯': 'Repeat Offender', '主人回家': "CJM's Home", '同伙': 'The Accomplice', '不速之客': 'Uninvited Guest', '铁证如山': 'Hard Evidence', '又不是啵啵干的': "Bobo Still Didn't Do It", '一箱杯子，一只不剩。CJM 终于买了保温杯。': 'A whole box of cups, all gone. CJM finally bought a steel tumbler.', '旧的全碎了，我又买了一箱。': 'The old ones are all broken. I bought a whole new box.', '这次放在哪儿，我想了一晚上。': 'I spent all night deciding where to put these.', '看番外': 'Bonus chapter',
'第一次作案，手法生疏，但很可爱。': 'A clumsy first crime, but a very cute one.', '所有快递箱均已被列为从犯。': 'All delivery boxes have been named as accessories.', 'CJM 开始怀疑人生，也开始怀疑猫。': 'CJM is starting to question life. And the cat.', '机器人什么都没看见，也什么都没说。': 'The robot saw nothing and said nothing.', '啵啵被吸秃了一小块，CMY 说下周还来。': 'Bobo has a small bald patch now. CMY says she is coming back next week.',
'先把上一章破完': 'Close the previous chapter first', '爪印 {0} / {1}': 'Paws {0} / {1}', '第 {0} 关 {1}，{2} 个爪印': 'Level {0}, {1}, paws: {2}', '第 {0} 关，还没解锁': 'Level {0}, locked', '还没解锁，先过前一关。': 'Still locked. Clear the level before it first.', '第 {0} 关：{1}': 'Level {0}: {1}',
// ---- 提示栏 ----
'咖啡？啵啵拒绝。': 'Coffee? Bobo refuses.', '太高了，得先找个东西垫一脚。': 'Too high. Find something to step on first.', '要站到和杯子一样高，才推得动它。': 'You have to stand as high as the cup to push it.', '推不动，后面有东西挡着。': "Won't budge. Something is in the way.", '摔在沙发上不响，没意思。': 'It would land on the sofa without a sound. Boring.', '后面没地方躲，啵啵不敢碰黄瓜。': 'No room to jump back. Bobo will not touch that cucumber.', '这是人，不是猫爬架。': 'That is a person, not a cat tree.', '挣扎也没用，已经被抱住了。点「撤销」退回去吧。': 'No use struggling, Bobo is caught. Tap Undo to step back.', 'CJM 正盯着呢！躲到高柜后面，就能把人甩掉。': 'CJM is watching! Hide behind a tall cabinet to get away.',
'它自己掉的。': 'It fell on its own.', '是地心引力，不是我。': 'That was gravity, not me.', '本来就放歪了。': 'It was crooked to begin with.', '只是帮你检查质量。': 'Just a quality check.', '我还没用力呢。': 'I barely touched it.',
'CJM 回来时，啵啵睡得很香。': 'When CJM came back, Bobo was fast asleep.', '现场只剩一只无辜的啵啵。': 'Only one innocent Bobo was found at the scene.', '证据不足，无法起诉啵啵。': 'Not enough evidence to charge Bobo.', '啵啵表示：一直在睡觉。': "Bobo's statement: I was asleep the whole time.",
'手指在房间里滑动，啵啵就会走。': 'Swipe in the room to move Bobo.', '用方向键移动啵啵。': 'Move Bobo with the arrow keys.', '这一关没有小抄，卡住了就点「提示」。': 'No tips for this one. Tap Hint if you get stuck.', '站在隧道口停一下，才能钻到另一头。': 'Stop at the mouth of a tunnel to crawl to the other end.',
'一下碎两只，效率真高。': 'Two in one go. Very efficient.', ' 杯子全碎了，快回沙发装睡！': 'All the cups are gone. Back to the sofa and play asleep!', '黄瓜！！！啵啵弹飞了。': 'CUCUMBER!!! Bobo is airborne.', '杯子把纸箱砸扁了！咖啡被吸干，变成一块纸板路。': 'The cup flattened the box! It soaked up the coffee and became a cardboard path.', '快回沙发装睡！': 'Back to the sofa and play asleep!', '纸箱喝饱了咖啡，变成一块纸板路。': 'The box drank all the coffee and became a cardboard path.', '机器人把咖啡吸干了，今晚不用睡了。': "The robot drank all the coffee. It won't sleep tonight.",
'被 CJM 发现了！绕到高柜后面，就能甩掉。': 'CJM spotted you! Slip behind a tall cabinet to get away.', '甩掉了！CJM 找不到啵啵，愣在原地。': 'Got away! CJM is standing there, wondering where Bobo went.', 'CMY 凑过来了！下一步不跑开，就要被抱走了。': 'CMY is right next to you! Run now or get hugged.', '啵啵被 CMY 抱住猛吸，跑不掉了！点「撤销」退一步，或者「重来」。': 'CMY has Bobo and will not let go! Tap Undo to step back, or Restart.', '啵啵有种不祥的预感……这样好像过不了关了，撤销几步试试。': 'Bobo has a bad feeling... There may be no way out from here. Try undoing a few steps.',
'重新来过。按错了的话，点「撤销」能回到刚才那局。': 'Starting over. If that was a mistake, tap Undo to get your game back.', '回到刚才那局了。': 'Your game is back.', '刚才什么都没发生。': 'Nothing happened just now.', '接着刚才那局。不想继续的话，点「重来」。': 'Picking up where you left off. Tap Restart for a fresh start.',
'挣扎也没用，已经被抱住了。撤销 {0} 步还有救。': 'No use struggling, Bobo is caught. Steps to undo: {0}.', '这个局面太复杂，先走几步再问我。': 'This one is too tangled. Make a few moves and ask me again.', '这样已经走不通了，撤销 {0} 步就还有救。': 'This is a dead end. Steps to undo: {0}.', '{0}。照最短路线，还剩 {1} 步。': '{0}. Steps left on the shortest route: {1}.', '往上': 'Up', '往下': 'Down', '往左': 'Left', '往右': 'Right', '原地等一下': 'Wait here',
// ---- 过关 ----
'监控全拍到了，但啵啵很可爱': 'It is all on camera, but Bobo is cute', '啵啵装睡成功！': 'Bobo is "asleep"!', '摔碎 {0} 只杯子，走了 {1} 步。': 'Cups smashed: {0}. Steps: {1}.', '一步都没浪费。': 'Not one step wasted.', '干净利落。': 'Clean work.', '{0} 步以内就有三个爪印。': 'Finish in {0} steps for three paws.',
'结案报告：啵啵涉嫌摔碎 {0} 只杯子，留下 {1} / {2} 个爪印，被 CMY 抱走猛吸 {3} 次。': 'Final report on Bobo. Cups allegedly smashed: {0}. Paw prints left: {1} / {2}. Times hugged by CMY: {3}.', '还有 {0} 起案件没有侦破。': 'Cases still open: {0}.', '全部案件告破。': 'All cases closed.', '最终结论：不是啵啵干的。': "Verdict: Bobo didn't do it.", '本案撤销': 'Case dismissed', '回到选关': 'Back to levels',
'最后一只杯子也碎了': 'The last cup is gone', '啵啵跑回沙发，闭上眼睛装睡。CJM 的脚步声越来越近了……': "Bobo runs back to the sofa and shuts both eyes. CJM's footsteps are getting closer...", '「{0}」结案！': 'Case closed: {0}!', '接着看': 'Keep watching',
// ---- CJM 的台词 ----
'啵啵，离杯子远点！': 'Bobo, away from the cup!', '我看着你呢。': "I'm watching you.", '爪子放下！': 'Paws down!', '我数三下，三！': 'I count to three. Three!', '你给我站住！': 'Stop right there!', '小短腿还挺快。': 'Fast, for such short legs.', '又想推哪个？': 'Which one is it now?', '别装无辜！': "Don't play innocent!", '有本事别回家吃饭！': 'No dinner for you, then!', '今天一个都不许碎！': 'Nothing breaks today!',
'抓到你了吧！': 'Got you!', '想都别想。': "Don't even think about it.", '爪子，拿开。': 'Paw. Off.', '别用那种眼神看我。': "Don't give me that look.", '再推一个试试？': 'Go on, push one more.',
'猫呢？？': "Where's the cat??", '啵啵？你又在干嘛？': 'Bobo? What are you up to?', '太安静了，肯定有鬼。': "Too quiet. Something's up.", '别以为我看不见你！': "Don't think I can't see you!",
'啵！啵！': 'BO! BO!', '那是我最喜欢的杯子！': 'That was my favorite cup!', '我听见了！！': 'I heard that!!', '这个月第几个了？': 'How many is that this month?', '嗯？': 'Hm?',
// ---- CMY 的台词 ----
'嘿嘿啵啵嘿嘿……': 'Hehe Bobo hehe...', '小咪，妈妈喜欢❤️': 'Kitty, mama loves you❤️', '让我闻闻你的小脚！': 'Let me sniff those toes!', '就吸一口，就一口！': 'One sniff, just one!', '肚皮借我埋一下脸！': 'Let me bury my face in that belly!', '啵啵你好香啊嘿嘿！': 'Bobo, you smell so good hehe!', '别跑呀，妈妈爱你❤️': "Don't run, mama loves you❤️", '嘿嘿，今晚跟我回家！': 'Hehe, come home with me tonight!', '今天非抱到你不可！': 'I WILL hug you today!', '跑什么跑，就抱一下！': 'Why run? Just one hug!', '今天这个猫我吸定了！': 'I am sniffing this cat today!',
'闻到你了嘿嘿……': 'I can smell you hehe...', '小脚！我看到小脚了！': 'Toes! I see toes!', '手忍不住了嘿嘿！': "My hands can't help it hehe!", '乖，让妈妈亲一口❤️': 'Be good, one kiss for mama❤️', '来，让我抱抱❤️': 'Come here, hug time❤️', '嘿嘿，跑不掉了吧？': 'Hehe, nowhere to run now?',
'嘿嘿啵啵嘿嘿❤️': 'Hehe Bobo hehe❤️', '吸——————哈！': 'Sniiiiiiiff... haah!', '妈妈的小咪！不还了！': "Mama's kitty! Not giving you back!", '亲亲亲亲亲亲亲❤️': 'Mwah mwah mwah mwah❤️', '是肚皮！是肚皮啊！！': 'The belly! THE BELLY!!', '碎得好！妈妈喜欢❤️': 'Nice smash! Mama loves it❤️', '嘿嘿，坏咪咪，更爱了！': 'Hehe, bad kitty. I love you more!',
'啵啵好聪明，嘿嘿！': 'Bobo is so smart, hehe!', '放我出去！！': 'Let me out!!', '啵啵，你故意的吧？': 'Bobo, you did this on purpose!', '谁放的纸箱！！': 'Who put this box here!!', '小咪，给妈妈开开门❤️': 'Kitty, open up for mama❤️', '隔着纸箱也能闻到你嘿嘿！': 'I can smell you through the box hehe!',
'CMY 被纸箱关在里面了，暂时出不来。': "CMY is boxed in. She can't get out for now.",
'地上全是咖啡，过不去！': "Coffee everywhere, I can't get through!", '小咪等等，妈妈找块抹布！': 'Wait, kitty, mama needs a mop!', '机器人呢？快来擦地！': 'Where is the robot? Clean this up!',
'CMY 被咖啡拦住了，暂时出不来。': "Coffee is blocking CMY. She can't get out for now.",
// ---- 两人同场 ----
'好变态。': 'So creepy.', '轻点儿。': 'Easy there.', '谢谢夸奖嘿嘿！': 'Thank you hehe!', '轻不了嘿嘿！': "Can't hehe!", '嘿嘿，小脚……': 'Hehe, toes...', '它掉的毛能给我吗？': 'Can I keep the shed fur?', '你到底是来看谁的？': 'Who are you here to see, anyway?', '啵啵。': 'Bobo.', '……行。': '...Fine.', '帮我看着杯子。': 'Watch the cups for me.', '什么杯子？我只看见猫。': 'What cups? I only see a cat.', '我的咖啡！！': 'My coffee!!', '你站哪边的？': 'Whose side are you on?', '我再给它买十个！': "I'll buy it ten more!", '那杯我一口没喝！': "I hadn't had a single sip!", '坏咪咪，更爱了嘿嘿！': 'Bad kitty, I love you more hehe!',
'哐当！': 'CRASH!', '哐当哐当！': 'CRASH CRASH!',
// ---- 关卡 ----
'第一只杯子': 'The First Cup', '咖啡放桌上了，应该没事吧？': "I left my coffee on the table. It'll be fine, right?", '跳上电视柜，把杯子一路推下去，再回沙发上装睡。': 'Jump on the TV stand, push the cup all the way off, then go back to the sofa and play asleep.',
'猫不沾咖啡': 'No Coffee for Cats', '新杯子。这次放在过道旁边。': 'New cup. I put it by the walkway this time.', '杯子碎了会留下一摊咖啡，啵啵绝不踩。': 'A broken cup leaves a coffee puddle, and Bobo never steps in it.',
'够不着的': 'Out of Reach', '贵的杯子我放高处了，你够不着的。': "The nice cup is up high. You can't reach it.", '杯子放多高，啵啵就要站多高。高柜太高，要先跳上矮柜再上去。': 'Bobo has to stand as high as the cup. Tall cabinets are too high to jump on directly, so hop on a low one first.',

'一石二鸟': 'Two Cups, One Paw', '高的低的各放一只，总有一只能活下来吧？': 'One up high, one down low. Surely one survives?', '跳上高柜，把杯子推下去，看看会砸到什么。': 'Get on the tall cabinet, push the cup off and see what it hits.',
'差一点点': 'Just Short', '两只杯子隔开放，这下砸不到了。': 'I moved the cups apart. No more double hits.', '低处的杯子离高柜还差一格。': 'The low cup is one tile too far from the tall cabinet.',
'咖啡杯套装': 'The Coffee Set', '我就加了一个班，回来少了三只杯子。': 'I worked late once and came home three cups short.',
'拆快递': 'Unboxing', '快递先放着，我加完班再拆。': "I'll open the package after work.", '没有矮柜，就把纸箱推到高柜旁边当台阶。纸箱推不动的时候，啵啵会跳上去。': 'No low cabinet? Push the box next to the tall one as a step. When the box is stuck, Bobo jumps on top of it.',
'快递到了': 'Special Delivery', '放柜子顶上，啵啵总够不着了。': "On top of the cabinet. Bobo can't reach it there.", '纸箱推到墙边就拉不回来了，推之前先想好。': 'A box pushed against a wall is stuck there, so think before you push.',
'垫脚石': 'Stepping Stone', '纸箱怎么自己会走？': 'Why does the box keep moving by itself?', '先看清楚纸箱要停在哪一格，再动手推。': 'Work out which tile the box has to end on before you push.',
'纸箱铺路': 'Paved with Cardboard', '谁把纸箱泡烂在走廊里的？': 'Who left a soggy box in the hallway?', '纸箱不光能垫脚，推进咖啡里还能铺成一条路。': 'Boxes are not just steps. Push one into coffee and it becomes a path.',
'买一送一': 'Buy One, Get One', '最近老熬夜，又买了两个咖啡杯。': 'Too many late nights. I bought two more coffee cups.', '先想好哪一摊咖啡留给纸箱。': 'Decide which puddle to save the box for.',
'搬家前夜': 'The Night Before Moving', '箱子别动，明天要用。': "Don't touch the boxes, I need them tomorrow.", 
'CJM 在家': 'Working from Home', '今天在家办公，我就跟着你，看你怎么推。': "I'm working from home today. I'll follow you around. Just try it.", 'CJM 看得见才会追。躲到高柜后面，头顶冒问号就是甩掉了。啵啵或杯子在红格里时不能推。': 'CJM only follows what CJM can see. Hide behind a tall cabinet: a question mark means you got away. You cannot push while Bobo or the cup is on a red tile.',
'猫呢': "Where's the Cat?", '开完会一抬头，猫呢？': 'I looked up after my meeting and the cat was gone.', '不急着动的时候，可以按「等一下」，让 CJM 先走。': 'No rush? Tap Wait and let CJM move first.',
'在家盯猫': 'Cat Watch', '我今天哪儿也不去，就盯着你。': "I'm not going anywhere today. I'm watching you.", 'CJM 会走到最后看见啵啵的地方，也就是虚线圈。把人引开，再绕回来下手。': 'CJM walks to where Bobo was last seen, marked by the dashed circle. Lead CJM away, then circle back.',

'视线死角': 'Blind Spot', '啵啵，你在柜子后面干嘛？': 'Bobo, what are you doing behind the cabinet?',

'新来的同事': 'New Coworker', '买了扫地机器人，家里终于干净了。': 'I bought a robot vacuum. A clean home at last.', '咖啡挡住路了，就让机器人来吸。地上的浅线是它要走的路线，啵啵走一步它走一步，按「等一下」可以原地等它。': 'Coffee in the way? Let the robot clean it up. The faint line is its route. It moves one step each time Bobo does, and you can tap Wait to stay put.',

'专车接送': 'Private Ride', '为什么机器人身上有猫毛？': 'Why is there cat hair on the robot?', '跳到机器人背上能搭车，也能借它的高度跳上高柜。按「等一下」原地不动。': 'Hop on the robot for a ride, or use it as a step up to a tall cabinet. Tap Wait to stay put.',
'等它顶住': 'Backed Up', '机器人怎么老往纸箱上撞？': 'Why does the robot keep bumping into the box?', '推不动的纸箱，才跳得上去。': 'Bobo can only jump on a box that won\'t budge.',

'老手艺': 'Old Tricks', '两只杯子又一起碎了，这手法我见过。': "Two cups at once again. I've seen this before.", '还记得「一石二鸟」吗？': 'Remember "Two Cups, One Paw"?',
'在里面等着': 'Wait in There', 'CMY 怎么发消息说她出不来了？': 'Why is CMY texting me that she is stuck?', '甩不掉她，就别让她出来。': "If you can't shake her off, don't let her out.",
'此路有咖啡': 'Coffee on the Road', '有 CMY 守着，这两只杯子总安全了吧？': 'CMY is on guard. These two cups must be safe, right?', '咖啡能拦住 CMY，可机器人会来打扫。': 'Coffee can stop CMY, but the robot will come and clean it.',
'箱子借我用用': "Borrowing That Box", 'CMY 说，我家的纸箱老是跟着她。': "CMY says the boxes in my home keep following her.", '关住她的那个箱子，待会儿还用得着。': "Don't forget the box that keeps her in. You'll need it later.", '轮流看着': "Taking Shifts", '今天我和 CMY 轮流看猫，总有一个看得住吧？': "CMY and I are watching the cat in shifts. One of us has to manage it, right?", '互相有个照应': "Safety in Numbers", '两只杯子放在一起，互相有个照应。': "I put the two cups together so they can look after each other.", '先别打扫': "Don't Clean Up Yet", '机器人今天特别勤快，地上一滴咖啡都没有。': "The robot worked so hard today. Not a drop of coffee on the floor.", '地上的咖啡，先别急着让机器人吸掉。': "Don't let the robot clean up the coffee too soon.", '调虎离山': "Wild Goose Chase", '我明明听见那边有动静，怎么又跑到这边来了？': "I heard a noise over there. So how did it get over here?",
'谁先谁后': 'First Things First', '两只杯子，我特意分开放的。': 'Two cups. I kept them apart on purpose.', '先砸哪只？想好再推。': 'Which one goes first? Think before you push.', '推之前先看看，杯子会掉到哪边。': 'Before you push, look where the cup will land.', '帮我顶一下': 'Hold This for Me', '啵啵把箱子推给我，是想让我帮忙搬家？': 'Bobo pushed a box at me. Does it want help moving?', '箱子后面站着人，就推不动了。那 CJM 该站哪儿？': "A box won't budge with a person behind it. So where should CJM stand?", '一次机会': 'One Shot', '我就转了个身，两只杯子都没了。': 'I turned around for one second. Both cups are gone.', '顺风车': 'Hitching a Ride', '我盯着猫，谁盯着机器人？': 'I watch the cat. Who watches the robot?', '被逼急了，黄瓜也能救命。': 'In a tight spot, even a cucumber can save you.', '此洞太小': 'Too Small for You', 'CMY 问我，有没有人能钻的隧道。': 'CMY asked me if they make tunnels in human size.',
'帮我看着点': 'Keep an Eye Out', 'CMY 说她帮我看着杯子。她看的是猫。': 'CMY said she would watch the cups. She watched the cat.',
'故技重施': 'Up to It Again', '一下碎两只，你还说不是你？': 'Two in one go, and it still was not you?',
'下午茶派对': 'Tea Party', '客人三点到，杯子都摆好了。': 'Guests at three. The cups are all set out.',
'CMY 来了': 'CMY Is Here', '今天 CMY 来玩。她超级爱猫，你自求多福。': 'CMY is visiting today. She is crazy about cats. Good luck.', 'CMY 不管杯子，只想抱猫。走进粉色格子马上被抱走；她要是走到你旁边，下一步赶紧跑。高柜顶上最安全。': 'CMY ignores the cups. She only wants the cat. Step on a pink tile and she grabs you at once. If she walks up to you, run on your next step. The top of a tall cabinet is safest.',
'CMY 又来了': 'CMY Is Back', 'CMY 说是来看我的，我不信。': "CMY says she came to see me. I don't buy it.",
'猫车': 'Cat Taxi', 'CMY 说机器人驮着猫的样子要拍一百张。': 'CMY wants a hundred photos of the cat riding the robot.', '骑着机器人能赶在 CMY 前面跑，但别骑进粉色格子。': "Ride the robot to stay ahead of CMY, but don't ride into a pink tile.",
'那是什么': 'What Is That', 'CMY 带来的菜掉了一根，晚点再捡。': "One of CMY's vegetables fell out. I'll pick it up later.", '啵啵怕黄瓜，一碰就往后弹两格，能直接弹上高柜。': 'Bobo is scared of cucumbers. Touch one and Bobo flies back two tiles, even onto a tall cabinet.',
'黄瓜快递员': 'Cucumber Express', '机器人和黄瓜，应该没什么关系吧？': 'The robot and the cucumber have nothing to do with each other, right?', '被黄瓜吓一跳能弹上高处，剩下的咖啡交给机器人。': 'A cucumber scare gets you up high. Leave the rest of the coffee to the robot.',
'猫条攻势': 'Treat Offensive', 'CMY 带了猫条，说你看着有点寂寞。有吗？': 'CMY brought treats. She says you look lonely. Do you?',
'新玩具': 'New Toy', '我看小蓝书上说，多给猫准备点玩具，猫就不会摔杯子了。': 'I read online that cats with enough toys stop breaking cups.', '从一头钻进去，会从另一头出来。站在洞口按「等一下」，就直接钻回去。': 'Go in one end and come out the other. Tap Wait at the opening to go straight back.',
'猫是液体': 'Cats Are Liquid', '怎么每次杯子一碎，你都在沙发上？': 'Why are you always on the sofa when a cup breaks?', '隧道只有猫能钻，纸箱钻不过去。': "Only cats fit through the tunnel. Boxes don't.",
'神出鬼没': 'Now You See Me', '怪了，我不加班那几天，一只杯子都没碎。': "Strange. On the days I didn't work late, not one cup broke.",
'两面夹击': 'Surrounded', '今天我和 CMY 一起，看你往哪跑。': "It's CMY and me today. Let's see you run.",
'我装了监控，今晚就看。': "I put up a camera. I'm checking it tonight.",
'啵啵，是你干的吧': 'Bobo, It Was You', '算了，过来抱抱。': 'Never mind. Come here, hug time.',
// ---- 片头 ----
'我回去继续工作了。': 'Back to work, then.', '快递先放这儿，加完班再拆。': "I'll leave this here and open it after work.", '这周我居家办公。': "I'm working from home this week.", '我就跟着你，看你怎么推。': "I'll be right behind you. Just try it.", '我买了扫地机器人！': 'I bought a robot vacuum!', '家里终于干净了。': 'A clean home at last.', '……？': '...?',
'嘿嘿，啵啵——': 'Hehe, Bobooo...', '啵啵，CMY 来看你了。': 'Bobo, CMY is here to see you.', '我还带了菜，今天晚上吃！': 'I brought veggies for dinner too!', '小蓝书上说，多给猫准备点玩具，': 'I read online that cats with enough toys...', '猫就不会摔杯子了。': '...stop breaking cups.', '……我还是装个监控吧。': "...I'm getting a camera.",
// ---- 结局 ----
'最后一只也碎了……': 'That was the last one...', '啵啵，为什么你一直要摔我的杯子啊？': 'Bobo, why do you keep breaking my cups?', '呼……呼……': 'Zzz... zzz...', '算了，问你你也不说。': "Never mind. You won't tell me anyway.", '对了，我不是装了监控吗？': "Wait, didn't I put up a camera?",
'今天 18:40': 'Today 18:40', '今天 15:12': 'Today 15:12', '今天 09:26': 'Today 09:26', '昨天 21:03': 'Yesterday 21:03', '上周六': 'Last Saturday', '上周三': 'Last Wednesday', '上个月': 'Last month', '第一晚 23:00': 'First night 23:00', '书桌': 'Desk', '客厅': 'Living room',
'CJM 一段一段往回翻。': 'CJM scrolls back, clip by clip.', '最早的一段，是书桌上的摄像头拍的。': 'The oldest clip came from the camera on the desk.', '第一只杯子碎掉的那天晚上，CJM 靠咖啡加班。': 'The night the first cup broke, CJM was working late on coffee.', '啵啵等了很久。': 'Bobo waited a long time.', '这是今晚，CJM 第一次看它。': 'The first time CJM looked at Bobo all night.', '啵啵学会了一件事。': 'Bobo learned something.', '录像放完了。': 'The clip ends.',
'喵。': 'Meow.', '乖，马上就好。': 'Almost done, sweetie.', '喵——': 'Meooow...', '等一下哦。': 'Just a minute.', '啵啵！！': 'BOBO!!',
'原来你摔杯子，': 'So you broke all those cups', '是想让我陪你玩啊。': 'because you wanted me to play with you.', '为什么你家的杯子全没了？': 'Why are all your cups gone?', '是不是啵啵干的？': 'Was it Bobo?', '不是啵啵干的。': "Bobo didn't do it.", '是我不小心摔碎的。': 'I dropped them.', '我以后会小心翼翼的，不会再摔碎了。': "I'll be very careful. It won't happen again.", '……行吧。': '...If you say so.', '我们和啵啵的作品': 'Made by us and Bobo',
};
globalThis.EN = EN;
globalThis.tr = (s, ...a) => (LANG === 'en' && EN[s] !== undefined ? EN[s] : s).replace(/\{(\d)\}/g, (_, i) => typeof a[i] === 'string' ? tr(a[i]) : a[i]);
