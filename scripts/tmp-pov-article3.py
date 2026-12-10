p = 'src/data/povArticles.js'
s = open(p, encoding='utf8').read()

mirror = """### A Mirror, Not an Authority

AI has been trained on an enormous amount of human language. It can recognize common patterns in how people explain things, solve problems, and think about business.

That can be useful. But it does not make AI the final authority.

A mirror can show me something I have not noticed before, but the mirror does not get to decide what that reflection means. That responsibility remains mine.

### The Working Assistant"""

middle = """It handles the repetitive, time-consuming parts of communication and organization so the human owner has more energy for relationships, strategy, and final approvals.

### Begin With One Real Problem

A business owner does not need to understand every technical detail behind artificial intelligence before receiving value from it.

The owner may simply need help organizing a confusing list of tasks. An employee may need help turning years of experience into a written procedure. A salesperson may need help preparing questions before a meeting.

Those are not science-fiction problems. They are ordinary human problems, and artificial intelligence can help with them.

So don't begin with:

> How will AI change the entire world?

Begin with:

> What is one useful thing I need help understanding or accomplishing today?

A practical experience changes the conversation. AI stops feeling like a distant force. It becomes a tool sitting on the workbench.

### Productivity Is Not Just Doing More

Artificial intelligence is often promoted as a way to do more work in less time. Sometimes that is valuable. But productivity should mean more than producing a greater volume of activity.

A business does not necessarily need more content. It needs clearer communication. It may not need more leads. It may need better follow-up. It may not need more software. It may need the systems it already owns to work together.

Sometimes the best use of AI is reducing unnecessary work, helping someone make a better decision, or revealing that a task should not be done at all.

Useful productivity creates more clarity, not merely more motion.

### The Wisdom Still Comes From Life

Artificial intelligence can process an enormous amount of information. But information is not the same as wisdom.

Wisdom comes from living. It comes from experience, failure, and responsibility. It comes from making decisions when the answer is unclear, keeping promises, and seeing the consequences of our actions.

AI has not lived your life. It has not served your customers. It has not carried your responsibilities.

That is why it can help you think, but it cannot do your thinking for you.

### You Are Still Responsible"""

start = s.index('id: "what-ai-is-and-isnt"')
end = s.index('id: "from-diy-to-done-for-you"')
block = s[start:end]
assert block.count('### The Working Assistant') == 1
block = block.replace('### The Working Assistant', mirror, 1)
old_mid_start = block.index('It handles the repetitive, time-consuming parts')
old_mid_end = block.index('### You Are Still Responsible') + len('### You Are Still Responsible')
block = block[:old_mid_start] + middle + block[old_mid_end:]
block = block.replace('relatedLessonIds: ["ai-foundations", "digital-trust"]', 'relatedLessonIds: ["ai-not-a-monster", "ai-foundations"]', 1)
s = s[:start] + block + s[end:]
open(p, 'w', encoding='utf8').write(s)
print('ok')
