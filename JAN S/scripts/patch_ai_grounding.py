from pathlib import Path
import re
p = Path('/home/ubuntu/jan-samadhan/server/routers.ts')
s = p.read_text()
s = s.replace('getLifecycleEvents, getNotifications, getProblemById, getProblemImpact, getProblemMatchData, getProblemTimeline,', 'getLifecycleEvents, getNotifications, getProblemById, getProblemByCode, getProblemImpact, getProblemMatchData, getProblemTimeline,')
replacement = '''    ask: publicProcedure.input(z.object({ question: z.string().min(2).max(1200), language: z.enum(["en", "hi"]).optional(), sessionId: z.number().int().positive().optional() })).mutation(async ({ ctx, input }) => {
      const data = await getExploreData();
      const requestedCode = input.question.match(/JS-\\d{4}-[A-Z0-9]+/i)?.[0];
      const [platformProblems, platformProjects, dashboard, activeRows, exact] = await Promise.all([listProblems({ query: input.question }), getProjects(), getDashboardData(), getActiveProjects(), requestedCode ? getProblemByCode(requestedCode) : Promise.resolve(undefined)]);
      const exactContext = exact ? `Exact problem record: ${exact.problemCode} | ${exact.title} | status=${exact.status} | district=${exact.district} | priority=${exact.priority} | created=${formatIST(exact.createdAt)} | submittedEmail=${exact.submitterEmail ?? "not recorded"}.` : "No exact problem code was found; answer with advisory context only.";
      const context = `${exactContext} Problems: ${platformProblems.slice(0, 8).map(p => `${p.problemCode} | ${p.title} | ${p.district} | status=${p.status} | priority=${p.priority}`).join("; ") || "No matching problem records found"}. Active joined projects: ${activeRows.slice(0, 8).map(({ project, problem, institution, department }) => `${project.projectCode ?? project.id} | ${problem.problemCode} | ${problem.status} | progress=${project.progress}% | institution=${institution?.name ?? "pending"} | department=${department?.name ?? "not recorded"}`).join("; ") || "No active projects found"}. Projects: ${platformProjects.slice(0, 8).map(p => `${p.name} | status=${p.status} | progress=${p.progress}%`).join("; ") || "No matching project records found"}. Institutions: ${data.institutions.map(i => `${i.name} — ${i.researchAreas}`).join("; ")}. Startups: ${data.startups.map(s => `${s.name} — ${s.sector} — ${s.capabilities}`).join("; ")}. Schemes: ${data.schemes.map(s => `${s.name} — ${s.sourceName}`).join(", ")}. Solutions: ${data.solutions.map(s => s.name).join(", ")}. Impact totals: ${JSON.stringify(dashboard)}.`;
      const language = input.language ?? "en";
      const answer = await answerAssistant(input.question, context, language);
      const db = await getDb(); let sessionId = input.sessionId;
      if (db && !sessionId) { const sessionResult = await db.insert(aiChatSessions).values({ userId: ctx.user?.id ?? null, language }).$returningId(); sessionId = Number(sessionResult[0]?.id); }
      if (db && sessionId) await db.insert(aiChatMessages).values([{ sessionId, role: "user", content: input.question }, { sessionId, role: "assistant", content: answer, sourceRefs: { question: input.question, exactProblemCode: exact?.problemCode, matchedProblems: platformProblems.slice(0, 8).map(p => p.problemCode), advisory: true } }]);
      return { answer, sessionId, sources: [...(exact ? [{ type: "problem", id: exact.id, label: exact.problemCode }] : []), ...platformProblems.slice(0, 8).map(p => ({ type: "problem", id: p.id, label: p.problemCode }))] };
    }),
    history:'''
s2, count = re.subn(r'    ask: publicProcedure.*?\n    history:', lambda _: replacement, s, count=1, flags=re.S)
if count != 1:
    raise SystemExit('AI ask route anchor not found')
p.write_text(s2)
print('AI grounding patch applied')
