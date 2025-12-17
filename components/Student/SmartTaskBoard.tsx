import React, { useState, useRef, useEffect } from 'react';
import { Task, TaskDifficulty, TaskType } from '../../types';
import { BookOpen, AlertTriangle, ArrowRight, Star, Map, Lock, ChevronDown, ChevronRight, PlayCircle, Code2, GraduationCap, ArrowUp } from 'lucide-react';

interface Props {
  onSelectTask: (task: Task) => void;
  completedTaskIds: string[]; // Add prop to show completion status
}

// Data Structure for the Curriculum
interface CurriculumChapter {
  id: string;
  title: string;
  tasks: Task[];
}

interface CurriculumPart {
  id: string;
  title: string;
  chapters: CurriculumChapter[];
}

// --- FULL SYLLABUS DATA ---
export const CURRICULUM: CurriculumPart[] = [
  {
    id: 'part1',
    title: '第一部分：Python入门 —— 和AI做编程搭档',
    chapters: [
      {
        id: 'ch1',
        title: '第1章 认识Python：开启编程大门',
        tasks: [
          {
            id: '1.1',
            type: TaskType.KNOWLEDGE,
            title: '1.1 [知识] 什么是Python？',
            description: '了解Python为什么被称为编程界的“万能工具”。',
            difficulty: TaskDifficulty.NOVICE,
            concept: 'Python简介',
            content: `### 1.1.1 为什么学Python？
Python 就像英语一样，是人与计算机沟通的语言。它简单有趣，代码像说话一样自然。

### 1.1.2 生活中的Python
你玩的游戏（如《我的世界》脚本）、看的推荐视频（抖音算法）、甚至火星探测器的数据分析，背后都有 Python 的身影。

### 1.1.3 本课程玩法
我们将不再枯燥地背代码，而是拥有一个 **AI 编程搭档**。它会帮你生成代码草稿，而你需要做“代码侦探”，找出它故意留下的破绽。`,
            quiz: {
              question: "以下关于 Python 的描述，哪项是错误的？",
              options: ["Python 代码读起来很难懂，像乱码一样", "Python 可以用来做游戏和数据分析", "学习 Python 可以帮助我们指挥计算机干活", "Python 是目前最流行的编程语言之一"],
              correctAnswerIndex: 0,
              explanation: "Python 以其简洁、易读著称，代码结构非常接近人类语言，而不是乱码。"
            }
          },
          {
            id: '1.2',
            type: TaskType.KNOWLEDGE,
            title: '1.2 [知识] 准备工作：把工具装回家',
            description: '选对AI助手，搭建Python环境，建立使用约定。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '环境搭建',
            content: `### 1.2.1 选对AI小助手
我们推荐使用编程猫 AI 或 豆包 AI。在本平台中，右侧的 AI 导师已经准备就绪！

### 1.2.2 AI 使用约定
**AI 是辅助，不是代笔。**
- ✅ 让 AI 解释看不懂的代码
- ✅ 让 AI 帮你检查错误
- ❌ 直接复制 AI 的答案去交作业`,
            quiz: {
              question: "在这个课程中，我们应该如何正确使用 AI？",
              options: ["不管遇到什么问题，直接让 AI 写出最终代码", "完全不理会 AI，只靠自己死记硬背", "把 AI 当作导师，让它解释代码和提示思路，但自己动手修改", "用 AI 生成代码后直接提交，不看内容"],
              correctAnswerIndex: 2,
              explanation: "AI 的作用是辅助学习和启发思路，真正的编程能力需要通过自己思考和动手修改来获得。"
            }
          },
          {
            id: '1.3.1',
            type: TaskType.CODE,
            title: '1.3 [实战] 第一次编程：让电脑打招呼',
            description: '任务：用AI生成“专属问候语”代码。读懂 print() 函数的小魔法。',
            difficulty: TaskDifficulty.NOVICE,
            concept: 'print() 函数',
            preSetDefectType: '语法错误 (SyntaxError: missing parentheses)',
            solution: `print("你好，欢迎来到 Python 世界！")
print("这是我的第一行代码。")`
          },
          {
            id: '1.4',
            type: TaskType.CODE,
            title: '1.4 [综合] 个性化校园问候墙',
            description: '设计“编程问候板”，打印3条内容：班级、值日生、祝福语。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '变量与注释',
            preSetDefectType: '变量名未定义 (NameError)',
            solution: `# 定义变量
class_name = "三年二班"
student_name = "李明"

# 打印问候墙
print("班级：" + class_name)
print("今日值日生：" + student_name)
print("祝大家学习进步，天天开心！")`
          }
        ]
      },
      {
        id: 'ch2',
        title: '第2章 基础语法 —— AI帮你避坑纠错',
        tasks: [
          {
            id: '2.1',
            type: TaskType.KNOWLEDGE,
            title: '2.1 [知识] 变量：给数据起个好名字',
            description: '什么是变量？命名有什么规则？',
            difficulty: TaskDifficulty.NOVICE,
            concept: '变量',
            content: `### 2.1.1 什么是变量？
想象一个个盒子，我们把数据（如你的名字、年龄）放进去，并在盒子上贴个标签，这个标签就是**变量名**。

### 2.1.2 命名小规则
1. 只能由字母、数字、下划线组成。
2. 不能以数字开头。
3. 不能用 Python 的关键字（如 print, if）。
4. 见名知意：比如用 \`name\` 存名字，不要用 \`a\`。`,
            quiz: {
              question: "以下哪个是合法的 Python 变量名？",
              options: ["2nd_place", "my-name", "user_age", "print"],
              correctAnswerIndex: 2,
              explanation: "A以数字开头(错)，B用了减号(错)，D是关键字(错)。只有 user_age 符合规则。"
            }
          },
          {
            id: '2.2',
            type: TaskType.KNOWLEDGE,
            title: '2.2 [知识] 数据类型：数字和文字不一样',
            description: '整数、小数、字符串的区别。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '数据类型',
            content: `### 2.2.1 常用类型
- **整数 (int)**: 1, 100, -5
- **小数 (float)**: 3.14, 0.5
- **字符串 (str)**: 用引号包裹的文字，如 "Hello", '123'

### 2.2.2 小陷阱
数字 \`123\` 和 字符串 \`"123"\` 是不一样的！数字可以做加减法，字符串只能做拼接。`,
            quiz: {
              question: "在 Python 中，表达式 '10' + '20' 的结果是？",
              options: ["30", "1020", "报错", "10+20"],
              correctAnswerIndex: 1,
              explanation: "因为它们带了引号，所以是字符串。字符串相加是拼接，不是数学运算。所以是 '1020'。"
            }
          },
          {
            id: '2.3',
            type: TaskType.CODE,
            title: '2.3 [实战] 零花钱计算器',
            description: '做一个“零花钱计算器”。算术运算与比较运算。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '运算符',
            preSetDefectType: '逻辑错误 (计算公式错误)',
            solution: `income = 100   # 收入
expense = 35   # 支出
balance = income - expense  # 计算余额

print("本周收入：", income)
print("本周支出：", expense)
print("当前余额：", balance)

# 看看钱够不够买玩具(假设玩具50元)
print("是否够买50元的玩具？", balance >= 50)`
          },
          {
            id: '2.4',
            type: TaskType.KNOWLEDGE,
            title: '2.4 [知识] 代码格式：缩进是“纪律”',
            description: 'Python 中最重要的格式规则——缩进。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '缩进与格式',
            content: `### 2.4.1 缩进规则
Python 靠**缩进**（通常是4个空格）来区分代码块。这就像写文章要分段一样。如果不缩进，或者缩进乱了，程序就会报错。

### 2.4.2 注释
用 \`#\` 开头的内容是给程序员看的，计算机会忽略它。`,
            quiz: {
              question: "关于 Python 缩进，说法正确的是？",
              options: ["缩进只是为了好看，不影响运行", "可以用 3 个空格，也可以用 4 个，混着用没事", "缩进决定了代码的层级关系，必须严格遵守", "只有函数里才需要缩进"],
              correctAnswerIndex: 2,
              explanation: "Python 强制使用缩进来表示代码块结构，缩进错误会直接导致 IndentationError。"
            }
          },
          {
            id: '2.5',
            type: TaskType.CODE,
            title: '2.5 [综合] 我的校园生活数据卡',
            description: '制作个人校园数据卡，包含姓名、年龄、身高、零花钱计算与比较。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '数据类型与转换',
            preSetDefectType: '类型错误 (TypeError: str + int)',
            solution: `name = "Alex"
age = 12
height = 155.5  # 小数类型

print(f"学生姓名: {name}")
print(f"学生年龄: {age}")
print(f"学生身高: {height} cm")

# 类型转换示例
age_next_year = age + 1
print("明年的年龄是：" + str(age_next_year))`
          }
        ]
      }
    ]
  },
  {
    id: 'part2',
    title: '第二部分：核心逻辑 —— 让程序“动”起来',
    chapters: [
      {
        id: 'ch3',
        title: '第3章 流程控制 —— 教程序做判断、做循环',
        tasks: [
          {
            id: '3.1',
            type: TaskType.CODE,
            title: '3.1 [实战] 个人信息登记器',
            description: 'input()让程序“听”你说话。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '输入输出',
            preSetDefectType: '输入类型未转换 (Input remains string)',
            solution: `name = input("请输入你的名字：")
age_str = input("请输入你的年龄：")
age = int(age_str) # 记得转换成整数！

print(f"你好，{name}！")
print(f"明年你就 {age + 1} 岁了。")`
          },
          {
            id: '3.2',
            type: TaskType.KNOWLEDGE,
            title: '3.2 [知识] 条件语句：程序会“做选择”',
            description: 'if-else 结构，让程序变得聪明。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '条件判断',
            content: `### 3.2.1 if-else
如果满足条件，做这件事；否则，做那件事。
\`\`\`python
if age >= 18:
    print("成年")
else:
    print("未成年")
\`\`\`

### 3.2.2 if-elif-else
当选择多于两个时使用。例如成绩评级（优、良、及格、不及格）。`,
            quiz: {
              question: "如果 score = 85，执行 if score > 90: print('A') elif score > 80: print('B') 后输出什么？",
              options: ["A", "B", "A 和 B", "什么都不输出"],
              correctAnswerIndex: 1,
              explanation: "85 不大于 90，所以跳过第一个分支。85 大于 80，满足 elif 条件，输出 B。"
            }
          },
          {
            id: '3.3.4',
            type: TaskType.CODE,
            title: '3.3 [实战] 打印“九九乘法表”',
            description: 'for循环与while循环的应用。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '循环结构',
            preSetDefectType: '无限循环 (Infinite Loop)',
            solution: `# 使用两层嵌套循环
for i in range(1, 10):
    for j in range(1, i + 1):
        # end="\t" 表示不换行，用制表符隔开
        print(f"{j}x{i}={i*j}", end="\t")
    print() # 换行`
          },
          {
            id: '3.4',
            type: TaskType.CODE,
            title: '3.4 [综合] 运动会项目报名系统',
            description: '设计简易报名系统，根据成绩判断等级并批量处理。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '流程控制综合',
            preSetDefectType: '逻辑分支覆盖不全 (Logic Gap)',
            solution: `score = 92

if score >= 90:
    print("等级：优秀")
    print("获得金牌资格")
elif score >= 80:
    print("等级：良好")
    print("获得银牌资格")
else:
    print("等级：加油")
    print("继续努力")`
          }
        ]
      },
      {
        id: 'ch4',
        title: '第4章 数据容器 —— 装下多个数据',
        tasks: [
          {
            id: '4.1',
            type: TaskType.KNOWLEDGE,
            title: '4.1 [知识] 列表：万能收纳盒',
            description: '学习列表(List)的增删改查。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '列表 List',
            content: `### 4.1.1 什么是列表？
用方括号 \`[]\` 包起来的一组数据。比如 \`names = ["张三", "李四"]\`。

### 4.1.2 核心操作
- **查**: \`names[0]\` (注意：第一个元素索引是0！)
- **增**: \`names.append("王五")\`
- **删**: \`names.remove("张三")\``,
            quiz: {
              question: "my_list = ['a', 'b', 'c']，访问 my_list[1] 会得到什么？",
              options: ["a", "b", "c", "报错"],
              correctAnswerIndex: 1,
              explanation: "列表索引从 0 开始。索引 0 是 'a'，索引 1 是 'b'。"
            }
          },
          {
            id: '4.1.3',
            type: TaskType.CODE,
            title: '4.1 [实战] 班级点名器',
            description: '用列表做“班级点名器”，练习列表操作。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '列表索引与方法',
            preSetDefectType: '索引越界 (IndexError)',
            solution: `students = ["小明", "小红", "小刚"]

print(f"班级人数: {len(students)}")
print(f"第一个学生: {students[0]}")

students.append("新同学")
print(f"欢迎: {students[-1]}") # -1 表示最后一个`
          },
          {
            id: '4.2',
            type: TaskType.KNOWLEDGE,
            title: '4.2 [知识] 字典：键值配对不混乱',
            description: '像通讯录一样的字典(Dictionary)。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '字典 Dictionary',
            content: `### 4.2.1 字典特点
用花括号 \`{}\` 包裹，数据成对出现（键:值）。
例如：\`scores = {"语文": 90, "数学": 95}\`。

### 4.2.2 使用场景
当你需要通过一个名字（键）快速找到对应的属性（值）时，字典比列表更好用。`,
            quiz: {
              question: "student = {'name': 'Tom', 'age': 12}，如何获取年龄？",
              options: ["student[1]", "student('age')", "student['age']", "student.age"],
              correctAnswerIndex: 2,
              explanation: "字典通过键（Key）来访问值（Value），语法是 dict['key']。"
            }
          },
          {
            id: '4.3',
            type: TaskType.CODE,
            title: '4.3 [综合] 班级图书角管理助手',
            description: '列表存书名，字典存数量。实现借书逻辑。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '数据容器综合',
            preSetDefectType: '键错误 (KeyError)',
            solution: `books = {
    "Harry Potter": 3, 
    "Python入门": 5
}

book_to_borrow = "Harry Potter"

if book_to_borrow in books and books[book_to_borrow] > 0:
    books[book_to_borrow] -= 1
    print(f"借阅成功！{book_to_borrow} 剩余 {books[book_to_borrow]} 本")
else:
    print("借阅失败，书名不存在或已借完")`
          }
        ]
      },
      {
        id: 'ch5',
        title: '第5章 函数 —— 代码的“万能模块”',
        tasks: [
          {
            id: '5.1',
            type: TaskType.KNOWLEDGE,
            title: '5.1 [知识] 函数基础：把代码“打包”',
            description: '为什么用函数？如何定义函数？',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '函数定义',
            content: `### 5.1.1 为什么用函数？
避免重复写代码。就像把常用的工具（如螺丝刀）打包在一个盒子里，随时取用。

### 5.1.2 结构
\`\`\`python
def 函数名(参数):
    # 代码块
    return 结果
\`\`\``,
            quiz: {
              question: "Python 中定义函数的关键字是？",
              options: ["function", "def", "define", "func"],
              correctAnswerIndex: 1,
              explanation: "def 是 define 的缩写，是 Python 定义函数的关键字。"
            }
          },
          {
            id: '5.2',
            type: TaskType.CODE,
            title: '5.2 [实战] 多功能计算器',
            description: '用函数封装加减乘除，练习参数传递。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '函数参数与返回',
            preSetDefectType: '缺少返回值 (Missing return)',
            solution: `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

result1 = add(10, 5)
result2 = subtract(10, 5)
print(f"10 + 5 = {result1}")
print(f"10 - 5 = {result2}")`
          },
          {
            id: '5.3',
            type: TaskType.CODE,
            title: '5.3 [综合] 小组作业评分计算器',
            description: '定义计算平均分和评级的函数，并嵌套调用。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '函数综合应用',
            preSetDefectType: '作用域错误 (Scope Error)',
            solution: `def calc_average(scores):
    total = sum(scores)
    return total / len(scores)

def get_grade(average):
    if average >= 90: return "A"
    elif average >= 80: return "B"
    else: return "C"

my_scores = [85, 92, 88]
avg = calc_average(my_scores)
grade = get_grade(avg)

print(f"平均分: {avg:.1f}, 等级: {grade}")`
          }
        ]
      }
    ]
  },
  {
    id: 'part3',
    title: '第三部分：实战应用与趣味拓展',
    chapters: [
      {
        id: 'ch6',
        title: '第6章 实用小项目 —— AI陪你做开发',
        tasks: [
          {
            id: '6.1',
            type: TaskType.CODE,
            title: '6.1 [实战] 校园日程提醒器',
            description: '存储课程表，实现“查课”和“下节课提醒”功能。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '字典与列表组合',
            preSetDefectType: '逻辑错误 (Dictionary lookup fail)',
            solution: `# 课程表：星期 -> 课程列表
schedule = {
    "Monday": ["Math", "English", "PE"],
    "Tuesday": ["Science", "Art", "Math"]
}

today = "Monday"
courses = schedule.get(today, [])
print(f"{today} 的课程: {courses}")`
          },
          {
            id: '6.2',
            type: TaskType.CODE,
            title: '6.2 [实战] 零花钱记账本',
            description: '记录收入支出、计算余额，并统计每周总花费。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '列表与数学运算',
            preSetDefectType: '变量作用域错误 (UnboundLocalError)',
            solution: `expenses = [12, 5, 20, 8, 15]
total_expense = 0

for amount in expenses:
    total_expense += amount

print(f"本周总支出: {total_expense} 元")
print(f"平均每天支出: {total_expense / len(expenses)} 元")`
          },
          {
            id: '6.3',
            type: TaskType.CODE,
            title: '6.3 [实战] 简易问答机器人',
            description: '用字典存问题和答案，实现自动回复校园问题。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '交互逻辑',
            preSetDefectType: '输入匹配失败 (String strict equality)',
            solution: `qa_db = {
    "校训": "厚德载物",
    "图书馆": "在教学楼三楼",
    "食堂": "在操场旁边"
}

question = "图书馆" # 模拟用户输入
answer = qa_db.get(question, "抱歉，我不知道这个问题的答案。")
print(f"问: {question}")
print(f"答: {answer}")`
          },
          {
            id: '6.4',
            type: TaskType.CODE,
            title: '6.4 [综合] 校园生活助手(整合版)',
            description: '整合课程查询、记账、问答三大功能。用户交互界面设计。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '模块化思维',
            preSetDefectType: '逻辑流程混乱 (Infinite loop in menu)',
            solution: `def show_menu():
    print("1. 查课表")
    print("2. 记账")
    print("3. 退出")

print("欢迎使用校园助手")
show_menu()`
          }
        ]
      },
      {
        id: 'ch7',
        title: '第7章 程序纠错与优化 —— 做细心的程序员',
        tasks: [
          {
            id: '7.1',
            type: TaskType.KNOWLEDGE,
            title: '7.1 [知识] 常见错误与调试',
            description: '识别语法错误 (SyntaxError) 与逻辑错误。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '调试技巧',
            content: `### 7.1.1 语法错误 (SyntaxError)
程序“长得”不对，完全无法运行。
例如：\`if x > 5\` 后面忘了加冒号 \`:\`。

### 7.1.2 逻辑错误
程序能跑，但结果不对。
例如：本来想算 \`x + y\`，结果写成了 \`x * y\`。或者循环次数多了一次（Off-by-one error）。

### 7.1.3 调试技巧
- **Print大法**：在关键位置 \`print(变量)\` 看看数值对不对。
- **小黄鸭调试法**：对着桌子上的鸭子（或空气）一行行解释你的代码，往往讲着讲着就发现错误了。`,
            quiz: {
              question: "程序没有报错，但算出的平均分是负数（明显不对），这属于什么错误？",
              options: ["语法错误", "逻辑错误", "系统错误", "缩进错误"],
              correctAnswerIndex: 1,
              explanation: "代码能跑通说明语法没问题，但结果不符合预期，属于逻辑错误。"
            }
          },
          {
            id: '7.1.3',
            type: TaskType.CODE,
            title: '7.1.3 [实战] 修复“点名器”',
            description: '修复AI故意留错的“点名器”代码（循环边界错误）。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '边界条件调试',
            preSetDefectType: '循环索引越界 (IndexError)',
            solution: `names = ["Alice", "Bob"]
# 错误写法可能是 range(3)
# 正确写法：
for i in range(len(names)):
    print(names[i])`
          },
          {
            id: '7.2',
            type: TaskType.KNOWLEDGE,
            title: '7.2 [知识] 代码优化：让程序更好用',
            description: '如何写出简洁、友好、高效的代码。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '代码质量',
            content: `### 7.2.1 简洁 (Concise)
不要写重复的代码。如果一段代码出现了两次，试着把它封装成函数。

### 7.2.2 友好 (User Friendly)
给用户清晰的提示。
❌ \`input()\` (用户不知道要输什么)
✅ \`input("请输入你的年龄：")\`

### 7.2.3 容错性
如果用户输入了乱码，程序不应该直接崩溃，而是提示“输入错误，请重试”。`,
            quiz: {
              question: "以下哪种做法能提升代码的“友好度”？",
              options: ["变量名使用 a, b, c 等简单的字母", "不写任何注释，保持文件干净", "在 input() 中添加清晰的提示语，告诉用户该输入什么", "把所有代码写在一行里"],
              correctAnswerIndex: 2,
              explanation: "清晰的提示语能让用户知道程序期望什么输入，这是提升用户体验的关键。"
            }
          },
          {
            id: '7.2.3',
            type: TaskType.CODE,
            title: '7.2.3 [实战] 优化“记账本”',
            description: '给记账本添加用户提示和错误处理，删除冗余代码。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '重构 Refactoring',
            preSetDefectType: '代码冗余 (Redundant Code)',
            solution: `try:
    cost = float(input("请输入花费: "))
    print(f"记录成功: {cost}")
except ValueError:
    print("输入错误，请输入数字！")`
          },
          {
            id: '7.3',
            type: TaskType.CODE,
            title: '7.3 [综合] 纠错与优化大挑战',
            description: '老师提供一段“有问题的成绩统计代码”，你需要定位错误、修复Bug并美化输出。',
            difficulty: TaskDifficulty.ADVANCED,
            concept: '综合调试能力',
            preSetDefectType: '复合错误 (Syntax + Logic)',
            solution: `# 综合练习参考答案
# (此处省略长代码)`
          }
        ]
      },
      {
        id: 'ch8',
        title: '第8章 爱上编程 —— 解锁更多玩法',
        tasks: [
          {
            id: '8.1',
            type: TaskType.CODE,
            title: '8.1 [实战] Python 小趣味：Turtle绘图',
            description: '使用 turtle 库画五角星，给图形上色、加名字。',
            difficulty: TaskDifficulty.NOVICE,
            concept: '图形化编程',
            preSetDefectType: '几何逻辑错误 (Angle calculation)',
            solution: `import turtle
t = turtle.Turtle()
for i in range(5):
    t.forward(100)
    t.right(144)`
          },
          {
            id: '8.2',
            type: TaskType.KNOWLEDGE,
            title: '8.2 [知识] 进阶方向与学习资源',
            description: 'Python 还能做什么？未来可以学什么？',
            difficulty: TaskDifficulty.NOVICE,
            concept: '拓展视野',
            content: `### 8.2.1 进阶方向
- **做游戏**: Pygame 库可以帮你写出贪吃蛇、飞机大战。
- **数据分析**: 想要统计全校成绩排名？Pandas 库是神器。
- **人工智能**: 现在的 AI 很多都是用 Python 写的！

### 8.3 学习资源
- **在线平台**: 编程猫、LeetCode
- **小技巧**: 遇到不会的函数，善用 AI 提问：“Python 怎么画圆？”
- **分享**: 把你的作品展示给同学，教是最好的学。`,
            quiz: {
              question: "如果你想用 Python 制作一个类似于“贪吃蛇”的 2D 小游戏，你应该学习哪个库？",
              options: ["Pandas", "Pygame", "Django", "Flask"],
              correctAnswerIndex: 1,
              explanation: "Pygame 是 Python 中最流行的 2D 游戏开发库。"
            }
          },
          {
            id: '8.4',
            type: TaskType.CODE,
            title: '8.4 [创作] 我的编程创意作品',
            description: '自主设计小作品（趣味图形 / 迷你游戏 / 生活工具）。需包含至少2个课程知识点。',
            difficulty: TaskDifficulty.INTERMEDIATE,
            concept: '创造性编程',
            preSetDefectType: '无 (开放任务)',
            solution: `# 这是一个开放性任务
# 期待你的创意！`
          }
        ]
      }
    ]
  }
];

export const SmartTaskBoard: React.FC<Props> = ({ onSelectTask, completedTaskIds }) => {
  const [activePartId, setActivePartId] = useState<string>(CURRICULUM[0].id);

  const activePart = CURRICULUM.find(p => p.id === activePartId) || CURRICULUM[0];
  const activePartIndex = CURRICULUM.findIndex(p => p.id === activePartId);
  const nextPart = CURRICULUM[activePartIndex + 1];

  // Ref for the main content container to handle scrolling
  const contentRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top whenever the active part changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activePartId]);

  // Scroll handler
  const handleScroll = () => {
    if (contentRef.current) {
      setShowScrollTop(contentRef.current.scrollTop > 300);
    }
  };

  const scrollToTop = () => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex h-full bg-gray-50 relative">
      {/* Sidebar: Parts Selection */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Map size={20} className="text-primary" />
            学习路线图
          </h2>
        </div>
        <div className="flex-1 py-2">
          {CURRICULUM.map((part) => (
            <button
              key={part.id}
              onClick={() => setActivePartId(part.id)}
              className={`w-full text-left px-4 py-4 border-l-4 transition-all hover:bg-gray-50
                ${activePartId === part.id 
                  ? 'border-primary bg-indigo-50/50 text-primary font-bold' 
                  : 'border-transparent text-gray-600 hover:text-gray-900'}`}
            >
              <div className="text-xs uppercase tracking-wider opacity-70 mb-1">
                {part.title.split('：')[0]}
              </div>
              <div className="text-sm leading-tight">
                {part.title.split('：')[1]}
              </div>
            </button>
          ))}
        </div>
        
        <div className="p-4 bg-slate-50 border-t border-gray-200">
          <div className="flex items-center gap-2 text-xs text-gray-500">
             <Star className="text-yellow-400 fill-yellow-400" size={14} />
             <span>完成度: 0%</span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
             <div className="bg-green-500 h-full w-0" />
          </div>
        </div>
      </div>

      {/* Main Content: Chapters and Tasks */}
      <div 
        ref={contentRef} 
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-8 scroll-smooth"
      >
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <h1 className="text-2xl font-extrabold text-gray-900 mb-2">{activePart.title}</h1>
            <p className="text-gray-500">
              {activePart.id === 'part1' && '从零开始，认识你的 AI 编程助手。'}
              {activePart.id === 'part2' && '掌握编程的核心思维：顺序、分支与循环。'}
              {activePart.id === 'part3' && '将知识转化为创造力，解决实际问题。'}
            </p>
          </header>

          <div className="space-y-10">
            {activePart.chapters.map((chapter, index) => (
              <div key={chapter.id} className="relative pl-8 border-l-2 border-dashed border-gray-200 pb-2 last:pb-0 last:border-0">
                {/* Chapter Marker */}
                <div className="absolute -left-[11px] top-0 bg-white border-2 border-indigo-200 rounded-full w-5 h-5 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                </div>

                <div className="mb-4">
                   <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                     {chapter.title}
                   </h3>
                </div>

                {/* Tasks List (Full Width Cards) */}
                <div className="flex flex-col gap-4">
                  {chapter.tasks.map((task) => {
                    const isCompleted = completedTaskIds.includes(task.id);
                    return (
                      <div 
                        key={task.id} 
                        className={`group bg-white rounded-xl border shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden
                          ${task.type === TaskType.KNOWLEDGE 
                            ? 'border-amber-200 hover:border-amber-400' 
                            : 'border-indigo-100 hover:border-indigo-300'}
                          ${isCompleted ? 'ring-1 ring-green-500 border-green-500' : ''}`}
                        onClick={() => onSelectTask(task)}
                      >
                        {isCompleted && (
                          <div className="absolute top-0 right-0 border-b border-l border-green-100 bg-green-50 text-green-600 rounded-bl-xl p-1.5 z-10">
                            <Star size={14} fill="currentColor" />
                          </div>
                        )}
                        
                        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          {/* Content Section */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                               <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                                ${task.difficulty === TaskDifficulty.NOVICE ? 'bg-green-100 text-green-700' : 
                                  task.difficulty === TaskDifficulty.INTERMEDIATE ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                {task.difficulty}
                              </span>
                              
                              {task.type === TaskType.KNOWLEDGE ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1">
                                  <GraduationCap size={10} /> 知识闯关
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-indigo-100 text-indigo-700 flex items-center gap-1">
                                  <Code2 size={10} /> 编程实战
                                </span>
                              )}
                              
                              {task.title.includes('[综合]') && (
                                <span className="text-xs text-amber-500 flex items-center gap-1 font-bold">
                                  <Star size={12} className="fill-amber-500" /> 综合
                                </span>
                              )}
                            </div>
                            
                            <h4 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-primary transition-colors">
                              {task.title}
                            </h4>
                            <p className="text-sm text-gray-500 line-clamp-2 mb-3 max-w-3xl">
                              {task.description}
                            </p>
                            
                            <div className="inline-flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-1.5 rounded border border-slate-100">
                              <BookOpen size={12} />
                              <span className="truncate">核心概念: {task.concept}</span>
                            </div>
                          </div>
                          
                          {/* Button Section - Moved to Right */}
                          <div className="flex-shrink-0">
                             <div className={`px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold text-sm transition-all
                               ${task.type === TaskType.KNOWLEDGE 
                                 ? 'bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white' 
                                 : 'bg-indigo-100 text-indigo-700 group-hover:bg-primary group-hover:text-white'}`}>
                                
                                <span>{isCompleted ? '再次复习' : (task.type === TaskType.KNOWLEDGE ? '进入学习' : '开始编程')}</span>
                                {task.type === TaskType.KNOWLEDGE ? (
                                   <ArrowRight size={16} />
                                ) : (
                                   <PlayCircle size={16} />
                                )}
                             </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-8 bg-indigo-900 rounded-2xl text-white text-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">准备好迎接更多挑战了吗？</h3>
              <p className="text-indigo-200 mb-6 text-sm">完成当前章节以解锁下一阶段的成就徽章！</p>
              <button 
                onClick={() => nextPart && setActivePartId(nextPart.id)}
                disabled={!nextPart}
                className={`px-6 py-2 bg-white text-indigo-900 font-bold rounded-full transition-colors shadow-lg 
                  ${nextPart ? 'hover:bg-indigo-50' : 'opacity-50 cursor-not-allowed'}`}
              >
                {nextPart ? '进入下一部分的学习' : '已完成所有课程'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Back To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all animate-in fade-in zoom-in duration-300 z-40 group"
          title="返回顶部"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </div>
  );
};