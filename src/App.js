import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// ============================================================
// ⚠️  DADOS DE DEMONSTRAÇÃO — TODOS FICTÍCIOS
// Em produção estes arrays serão substituídos por chamadas
// ao banco de dados (ex: Supabase).
// ============================================================

const BASE_ALUNOS_AFLITOS = [
  { id: 1,  name: "ALUNO DEMO 01",  fee: 180, dueDay: 10, payDate: "2026-05-06", status: "Pago",     obs: "RECORRENTE",  email: "demo01@email.com", cpf: "000.000.000-01", phone: "81 90000-0001", level: "Iniciante",    attendance: ["2026-05-01","2026-05-04","2026-05-06","2026-05-08","2026-05-11","2026-05-13"], schedule: ["Seg-14h","Qua-14h","Sex-14h"] },
  { id: 2,  name: "ALUNO DEMO 02",  fee: 180, dueDay: 10, payDate: "2026-05-07", status: "Pago",     obs: "RECORRENTE",  email: "demo02@email.com", cpf: "000.000.000-02", phone: "81 90000-0002", level: "Iniciante",    attendance: ["2026-05-01","2026-05-04","2026-05-08","2026-05-11","2026-05-15"], schedule: ["Ter-16h","Qui-16h","Sex-18h","Seg-18h","Qua-18h"] },
  { id: 3,  name: "ALUNO DEMO 03",  fee: 180, dueDay: 10, payDate: null,         status: "Pendente", obs: "",             email: "demo03@email.com", cpf: "000.000.000-03", phone: "81 90000-0003", level: "Intermediário", attendance: ["2026-05-04","2026-05-11"] },
  { id: 4,  name: "ALUNO DEMO 04",  fee: 180, dueDay: 10, payDate: "2026-05-10", status: "Pago",     obs: "PIX",         email: "demo04@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-04","2026-05-06","2026-05-11","2026-05-13"], schedule: ["Qua-17h","Qui-17h"] },
  { id: 5,  name: "ALUNO DEMO 05",  fee: 180, dueDay: 10, payDate: null,         status: "Pendente", obs: "",             email: "demo05@email.com", cpf: "",               phone: "",             level: "Avançado",     attendance: [] },
  { id: 6,  name: "ALUNO DEMO 06",  fee: 180, dueDay: 10, payDate: null,         status: "Pendente", obs: "",             email: "demo06@email.com", cpf: "",               phone: "",             level: "Iniciante",    attendance: ["2026-05-01","2026-05-08"] },
  { id: 7,  name: "ALUNO DEMO 07",  fee: 180, dueDay: 15, payDate: "2026-05-15", status: "Pago",     obs: "DINHEIRO",    email: "demo07@email.com", cpf: "",               phone: "",             level: "Avançado",     attendance: ["2026-05-04","2026-05-06","2026-05-08","2026-05-11","2026-05-13","2026-05-15"] },
  { id: 8,  name: "ALUNO DEMO 08",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "demo08@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-06","2026-05-13"] },
  { id: 9,  name: "ALUNO DEMO 09",  fee: 180, dueDay: 15, payDate: "2026-05-14", status: "Pago",     obs: "PIX",         email: "demo09@email.com", cpf: "",               phone: "",             level: "Iniciante",    attendance: ["2026-05-08","2026-05-15"] },
  { id: 10, name: "ALUNO DEMO 10",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "demo10@email.com", cpf: "",               phone: "",             level: "Avançado",     attendance: ["2026-05-11","2026-05-15"] },
  { id: 11, name: "ALUNO DEMO 11",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "demo11@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: [] },
  { id: 12, name: "ALUNO DEMO 12",  fee: 180, dueDay: 15, payDate: "2026-05-15", status: "Pago",     obs: "DINHEIRO",    email: "demo12@email.com", cpf: "",               phone: "",             level: "Iniciante",    attendance: ["2026-05-04","2026-05-11","2026-05-15"] },
  { id: 13, name: "ALUNO DEMO 13",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "demo13@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-11"] },
  { id: 14, name: "ALUNO DEMO 14",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "demo14@email.com", cpf: "",               phone: "",             level: "Iniciante",    attendance: [] },
  { id: 15, name: "ALUNO DEMO 15",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Avançado",     attendance: ["2026-05-06","2026-05-13"] },
  { id: 16, name: "ALUNO DEMO 16",  fee: 180, dueDay: 15, payDate: "2026-05-13", status: "Pago",     obs: "RECORRENTE",  email: "demo16@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-04","2026-05-06","2026-05-11","2026-05-13","2026-05-15"] },
  { id: 17, name: "ALUNO DEMO 17",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Iniciante",    attendance: [] },
  { id: 18, name: "ALUNO DEMO 18",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-04","2026-05-11"] },
  { id: 19, name: "ALUNO DEMO 19",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Iniciante",    attendance: [] },
  { id: 20, name: "ALUNO DEMO 20",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Avançado",     attendance: ["2026-05-04","2026-05-11"] },
  { id: 21, name: "ALUNO DEMO 21",  fee: 180, dueDay: 15, payDate: null,         status: "Pendente", obs: "",             email: "",                 cpf: "",               phone: "",             level: "Iniciante",    attendance: ["2026-05-06","2026-05-13"] },
  { id: 22, name: "ALUNO DEMO 22",  fee: 180, dueDay: 25, payDate: null,         status: "Pendente", obs: "",             email: "demo22@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-04","2026-05-11"] },
  { id: 23, name: "ALUNO DEMO 23",  fee: 180, dueDay: 25, payDate: null,         status: "Pendente", obs: "",             email: "demo23@email.com", cpf: "",               phone: "",             level: "Avançado",     attendance: [] },
];

const BASE_GASTOS_AFLITOS = [
  { id: 1, desc: "Aquecimento da Piscina (Gás)",   amount: 5500, month: 5 },
  { id: 2, desc: "Tratamento Químico da Água",      amount: 2400, month: 5 },
  { id: 3, desc: "Energia Elétrica",                amount: 1500, month: 5 },
  { id: 4, desc: "Manutenção do Filtro de Areia",   amount:  800, month: 5 },
];

// Unidade Prime Vida — dados fictícios de demonstração
const BASE_ALUNOS_PRIME = [
  { id: 1, name: "ALUNO PRIME 01", fee: 200, dueDay: 10, payDate: "2026-05-08", status: "Pago",     obs: "PIX",      email: "prime01@email.com", cpf: "", phone: "81 90000-1001", level: "Iniciante",    attendance: ["2026-05-01","2026-05-04","2026-05-08"] },
  { id: 2, name: "ALUNO PRIME 02", fee: 200, dueDay: 10, payDate: null,         status: "Pendente", obs: "",         email: "prime02@email.com", cpf: "", phone: "81 90000-1002", level: "Intermediário", attendance: ["2026-05-04","2026-05-11"] },
  { id: 3, name: "ALUNO PRIME 03", fee: 200, dueDay: 15, payDate: "2026-05-15", status: "Pago",     obs: "DINHEIRO", email: "prime03@email.com", cpf: "", phone: "",             level: "Avançado",     attendance: ["2026-05-04","2026-05-06","2026-05-11","2026-05-15"] },
  { id: 4, name: "ALUNO PRIME 04", fee: 200, dueDay: 15, payDate: null,         status: "Pendente", obs: "",         email: "",                 cpf: "", phone: "81 90000-1004", level: "Iniciante",    attendance: [] },
  { id: 5, name: "ALUNO PRIME 05", fee: 200, dueDay: 25, payDate: null,         status: "Pendente", obs: "",         email: "prime05@email.com", cpf: "", phone: "",             level: "Intermediário", attendance: ["2026-05-11","2026-05-15"] },
];

const BASE_GASTOS_PRIME = [
  { id: 1, desc: "Aluguel do Espaço",      amount: 3200, month: 5 },
  { id: 2, desc: "Tratamento da Água",     amount: 1800, month: 5 },
  { id: 3, desc: "Energia Elétrica",       amount:  950, month: 5 },
];

// ============================================================
// CREDENCIAIS DE DEMONSTRAÇÃO
// ⚠️  Trocar por autenticação real (Supabase Auth) em produção
// ============================================================
const CREDENTIALS = { user: "demo", password: "demo1234" };

const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
const MONTHS_FULL = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
// Configuração completa de níveis — emoji, cor, fundo e rótulo exibido
const LEVEL_CONFIG = {
  "Iniciante":     { emoji: "🟦", color: "#0369a1", bg: "#dbeafe", label: "🟦 Iniciante"     },
  "Intermediário": { emoji: "🟨", color: "#b45309", bg: "#fef9c3", label: "🟨 Intermediário"  },
  "Avançado":      { emoji: "🟩", color: "#166534", bg: "#dcfce7", label: "🟩 Avançado"      },
};
const LEVEL_COLORS = { Iniciante: "#0369a1", Intermediário: "#b45309", Avançado: "#166534" };
const LEVELS = Object.keys(LEVEL_CONFIG);

// Grade de horários: Seg-Sex, 14h–20h, slots de 1h
const DAYS      = ["Seg","Ter","Qua","Qui","Sex"];
const DAYS_FULL = ["Segunda","Terça","Quarta","Quinta","Sexta"];
const HOURS     = ["14h","15h","16h","17h","18h","19h","20h"];
const MAX_SLOTS = 5;
const PLAN_OPTIONS = [1, 2, 3, 4, 5];

// Tabela de planos e valores
const PLANOS = {
  "Sócio":      { "2x": 190, "3x": 200, "4x": 210 },
  "Não Sócio":  { "2x": 210, "3x": 220, "4x": 230 },
  "Militar":    { "3x": 160 },
  "Bebê":       { "3x": 230 },
};
const TAXA_MATRICULA  = 70;
const TAXA_EXTRA      = 30;
const TAXA_EXAME      = 30;
const TAXA_BANHO_LIVRE = 30;
const HORARIOS_BANHO = [
  { dias: "Quartas e Sextas", horas: "10h às 13h" },
  { dias: "Sábados e Domingos", horas: "09h às 15h" },
];

// ============================================================
// HELPERS
// ============================================================
function fmt(v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
function today() { return new Date(); }
function daysUntilDue(dueDay) {
  const now = today();
  const due = new Date(now.getFullYear(), now.getMonth(), dueDay);
  if (due < now) due.setMonth(due.getMonth() + 1);
  return Math.ceil((due - now) / 86400000);
}
function daysOverdue(dueDay) {
  const now = today();
  const due = new Date(now.getFullYear(), now.getMonth(), dueDay);
  if (due >= now) return 0;
  return Math.ceil((now - due) / 86400000);
}
function getPaymentAlert(student) {
  if (student.status === "Pago" || student.status === "Trancado") return null;
  const overdue = daysOverdue(student.dueDay);
  if (overdue >= 1) return { type: "overdue", days: overdue };
  const until = daysUntilDue(student.dueDay);
  if (until <= 5) return { type: "due_soon", days: until };
  return null;
}

function useLocalStorage(key, initial) {
  const [val, setVal] = useState(initial);
  const set = useCallback((v) => {
    const next = typeof v === "function" ? v(val) : v;
    setVal(next);
  }, [val]);
  return [val, set];
}

// ============================================================
// COMPONENTE: LOGIN
// ============================================================
function LoginPage({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    setTimeout(() => {
      if (user === CREDENTIALS.user && pass === CREDENTIALS.password) {
        onLogin(user);
      } else {
        setErr("Usuário ou senha incorretos.");
      }
      setLoading(false);
    }, 600);
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #0c4a6e 0%, #075985 40%, #0891b2 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif", position: "relative", overflow: "hidden"
    }}>
      {/* Decorative circles */}
      <div style={{ position:"absolute", top:-100, right:-100, width:400, height:400, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:-80, left:-80, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.04)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"30%", left:"5%", fontSize:120, opacity:0.04, pointerEvents:"none" }}>🏊</div>

      <div style={{
        background: "white", borderRadius: 24, padding: "48px 44px", width: "100%", maxWidth: 420,
        boxShadow: "0 32px 80px rgba(0,0,0,0.35)", position: "relative"
      }}>
        {/* Logo area */}
        <div style={{ textAlign:"center", marginBottom: 36 }}>
          <div style={{
            display:"inline-flex", alignItems:"center", justifyContent:"center",
            width:72, height:72, borderRadius:20, background:"linear-gradient(135deg,#0369a1,#06b6d4)",
            boxShadow:"0 8px 24px rgba(6,182,212,0.35)", marginBottom:16
          }}>
            <span style={{ fontSize:36 }}>🏊</span>
          </div>
          <h1 style={{ margin:0, fontSize:26, fontWeight:800, color:"#0c4a6e", letterSpacing:"-0.5px" }}>AcquaFlow</h1>
          <p style={{ margin:"4px 0 0", fontSize:13, color:"#64748b" }}>Gestão de Natação • Acesso Seguro</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#475569", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.5px" }}>Usuário</label>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:16, color:"#94a3b8" }}>👤</span>
              <input
                type="text" value={user} onChange={e => setUser(e.target.value)} required autoComplete="username"
                placeholder="seu.usuario"
                style={{
                  width:"100%", boxSizing:"border-box", padding:"12px 14px 12px 42px",
                  border:"2px solid #e2e8f0", borderRadius:12, fontSize:14, color:"#1e293b",
                  outline:"none", transition:"border-color 0.2s", background:"#f8fafc",
                  fontFamily:"inherit"
                }}
                onFocus={e => e.target.style.borderColor = "#0891b2"}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"}
              />
            </div>
          </div>

          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#475569", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.5px" }}>Senha</label>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:16, color:"#94a3b8" }}>🔒</span>
              <input
                type={show ? "text" : "password"} value={pass} onChange={e => setPass(e.target.value)} required autoComplete="current-password"
                placeholder="••••••••"
                style={{
                  width:"100%", boxSizing:"border-box", padding:"12px 48px 12px 42px",
                  border:"2px solid #e2e8f0", borderRadius:12, fontSize:14, color:"#1e293b",
                  outline:"none", transition:"border-color 0.2s", background:"#f8fafc",
                  fontFamily:"inherit"
                }}
                onFocus={e => e.target.style.borderColor = "#0891b2"}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"}
              />
              <button type="button" onClick={() => setShow(!show)} style={{
                position:"absolute", right:14, top:"50%", transform:"translateY(-50%)",
                background:"none", border:"none", cursor:"pointer", fontSize:16, color:"#94a3b8", padding:0
              }}>{show ? "🙈" : "👁️"}</button>
            </div>
          </div>

          <label style={{ display:"flex", alignItems:"center", gap:8, marginBottom:24, cursor:"pointer", fontSize:13, color:"#475569" }}>
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
              style={{ width:16, height:16, accentColor:"#0891b2", cursor:"pointer" }} />
            Permanecer conectado
          </label>

          {err && (
            <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, padding:"10px 14px", fontSize:13, color:"#dc2626", marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
              ⚠️ {err}
            </div>
          )}

          <button type="submit" disabled={loading} style={{
            width:"100%", padding:"14px", borderRadius:12, border:"none", cursor:"pointer",
            background: loading ? "#94a3b8" : "linear-gradient(135deg,#0369a1,#0891b2)",
            color:"white", fontWeight:700, fontSize:15, fontFamily:"inherit",
            boxShadow: loading ? "none" : "0 6px 20px rgba(8,145,178,0.4)",
            transition:"all 0.2s", letterSpacing:"0.3px"
          }}>
            {loading ? "Verificando..." : "Entrar no Sistema"}
          </button>
        </form>

        <p style={{ textAlign:"center", marginTop:20, fontSize:11, color:"#94a3b8" }}>
          AcquaFlow v1.0 • Demo: <strong>demo</strong> / <strong>demo1234</strong>
        </p>
      </div>
    </div>
  );
}

// ============================================================
// COMPONENTE: SELEÇÃO DE UNIDADE
// ============================================================
function UnitSelector({ onSelect, onLogout }) {
  const units = [
    { id: "aflitos", name: "Unidade Aflitos", subtitle: "Náutico dos Aflitos • Recife - PE", emoji: "🏊", color: "#0369a1", bg: "linear-gradient(135deg,#0c4a6e,#0369a1)" },
    { id: "prime", name: "Unidade Prime Vida", subtitle: "Jaboatão dos Guararapes - PE", emoji: "💪", color: "#065f46", bg: "linear-gradient(135deg,#064e3b,#059669)" },
  ];
  const [hover, setHover] = useState(null);

  return (
    <div style={{
      minHeight:"100vh", background:"linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 50%,#f0fdf4 100%)",
      fontFamily:"'Segoe UI',system-ui,sans-serif", display:"flex", flexDirection:"column"
    }}>
      <header style={{ background:"white", padding:"16px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", boxShadow:"0 1px 8px rgba(0,0,0,0.08)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:40, height:40, borderRadius:12, background:"linear-gradient(135deg,#0369a1,#06b6d4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🏊</div>
          <div>
            <div style={{ fontWeight:800, fontSize:18, color:"#0c4a6e" }}>AcquaFlow</div>
            <div style={{ fontSize:11, color:"#64748b" }}>Gestão de Natação</div>
          </div>
        </div>
        <button onClick={onLogout} style={{
          padding:"8px 16px", borderRadius:10, border:"1px solid #e2e8f0", background:"white",
          cursor:"pointer", fontSize:13, color:"#64748b", fontFamily:"inherit", display:"flex", alignItems:"center", gap:6
        }}>🚪 Sair</button>
      </header>

      <main style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:32 }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <h1 style={{ fontSize:32, fontWeight:800, color:"#0c4a6e", margin:0, letterSpacing:"-1px" }}>Selecione a Unidade</h1>
          <p style={{ fontSize:15, color:"#64748b", margin:"8px 0 0" }}>Escolha qual unidade deseja gerenciar</p>
        </div>

        <div style={{ display:"flex", gap:24, flexWrap:"wrap", justifyContent:"center" }}>
          {units.map(u => (
            <div key={u.id}
              onClick={() => onSelect(u.id)}
              onMouseEnter={() => setHover(u.id)}
              onMouseLeave={() => setHover(null)}
              style={{
                width:280, borderRadius:24, overflow:"hidden", cursor:"pointer",
                boxShadow: hover===u.id ? "0 20px 60px rgba(0,0,0,0.2)" : "0 6px 24px rgba(0,0,0,0.1)",
                transform: hover===u.id ? "translateY(-6px)" : "translateY(0)",
                transition:"all 0.25s", background:"white"
              }}>
              <div style={{ background:u.bg, padding:"32px 24px 24px", textAlign:"center", color:"white" }}>
                <div style={{ fontSize:56, marginBottom:12 }}>{u.emoji}</div>
                <div style={{ fontWeight:800, fontSize:20 }}>{u.name}</div>
                <div style={{ fontSize:12, opacity:0.85, marginTop:4 }}>{u.subtitle}</div>
              </div>
              <div style={{ padding:"20px 24px", display:"flex", justifyContent:"center" }}>
                <span style={{
                  background:u.bg, color:"white", borderRadius:10, padding:"10px 28px",
                  fontWeight:700, fontSize:14, letterSpacing:"0.3px"
                }}>Acessar →</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// ============================================================
// BADGE STATUS
// ============================================================
function StatusBadge({ student }) {
  if (student.status === "Trancado") return <span style={{ background:"#f1f5f9", color:"#475569", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>🔒 Trancado</span>;
  const alert = getPaymentAlert(student);
  if (student.status === "Pago") return <span style={{ background:"#dcfce7", color:"#166534", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>✅ Pago</span>;
  if (alert?.type === "overdue") return <span style={{ background:"#fee2e2", color:"#991b1b", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>🔴 {alert.days}d atraso</span>;
  if (alert?.type === "due_soon") return <span style={{ background:"#fef9c3", color:"#854d0e", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>⚠️ Vence em {alert.days}d</span>;
  return <span style={{ background:"#fee2e2", color:"#991b1b", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>🔴 Pendente</span>;
}

// ============================================================
// WHATSAPP HELPER
// ============================================================
function WhatsAppBtn({ student }) {
  const phone = student.phone?.replace(/\D/g, "");
  if (!phone) return <span style={{ fontSize:11, color:"#94a3b8" }}>Sem telefone</span>;
  const alert = getPaymentAlert(student);
  let msg = "";
  if (alert?.type === "due_soon") msg = `Olá, ${student.name.split(" ")[0]}! 👋 Sua mensalidade da escola de natação vence em ${alert.days} dia(s) (dia ${student.dueDay}). Antecipe o pagamento e evite pendências! 🏊`;
  else if (alert?.type === "overdue") msg = `Olá, ${student.name.split(" ")[0]}! Identificamos que sua mensalidade está em atraso há ${alert.days} dia(s). Por favor, regularize o quanto antes. 🙏`;
  else msg = `Olá, ${student.name.split(" ")[0]}! Tudo bem? 🏊 Sua mensalidade da escola de natação está em dia. Obrigado!`;
  const url = `https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" style={{
      background:"#25d366", color:"white", borderRadius:8, padding:"4px 10px",
      fontSize:11, fontWeight:700, textDecoration:"none", display:"inline-flex", alignItems:"center", gap:4
    }}>📲 WhatsApp</a>
  );
}

// ============================================================
// MODAL CADASTRO/EDIÇÃO DE ALUNO
// ============================================================
function StudentModal({ student, onSave, onClose }) {
  const [form, setForm] = useState(student || {
    name:"", fee:0, dueDay:10, status:"Pendente", payDate:"", obs:"",
    email:"", cpf:"", phone:"", level:"Iniciante", attendance:[],
    contractedDays: 2,
    schedule:[],
    extraSchedule:[],
    modalidade:"Sócio",
    temMatricula: false,
    temExame: false,
    temBanhoLivre: false,
  });
  const [extraConfirm, setExtraConfirm] = useState(null);
  const f = (k,v) => setForm(p => ({...p,[k]:v}));

  // Calcula fee automaticamente baseado na modalidade e plano
  function calcFee(modalidade, contractedDays, temMatricula, temExame, temBanhoLivre) {
    const planoKey = contractedDays + "x";
    const planoValores = PLANOS[modalidade] || {};
    const mensalidade = planoValores[planoKey] || 0;
    let total = mensalidade;
    if (temMatricula)   total += TAXA_MATRICULA;
    if (temExame)       total += TAXA_EXAME;
    if (temBanhoLivre)  total += TAXA_BANHO_LIVRE;
    return total;
  }

  // Ao mudar qualquer campo que afeta o fee, recalcula
  function setModalidade(m) {
    const planos = PLANOS[m] || {};
    const keys = Object.keys(planos).map(k => parseInt(k));
    const validDay = keys.includes(form.contractedDays) ? form.contractedDays : (keys[0] || 2);
    const newFee = calcFee(m, validDay, form.temMatricula, form.temExame, form.temBanhoLivre);
    setForm(p => ({...p, modalidade:m, contractedDays:validDay, fee:newFee}));
  }
  function setContractedDays(n) {
    const newFee = calcFee(form.modalidade, n, form.temMatricula, form.temExame, form.temBanhoLivre);
    const fixed = form.schedule||[];
    setForm(p => ({...p, contractedDays:n, fee:newFee,
      schedule: fixed.length > n ? fixed.slice(0,n) : fixed,
      extraSchedule: fixed.length > n ? [...fixed.slice(n), ...(p.extraSchedule||[])] : p.extraSchedule
    }));
  }
  function toggleAdditional(key) {
    const newVal = !form[key];
    const newFee = calcFee(
      form.modalidade, form.contractedDays,
      key==="temMatricula"  ? newVal : form.temMatricula,
      key==="temExame"      ? newVal : form.temExame,
      key==="temBanhoLivre" ? newVal : form.temBanhoLivre,
    );
    setForm(p => ({...p, [key]:newVal, fee:newFee}));
  }

  function handleSlotClick(slot) {
    const inFixed  = (form.schedule||[]).includes(slot);
    const inExtra  = (form.extraSchedule||[]).includes(slot);
    if (inFixed) { f("schedule", (form.schedule||[]).filter(s => s !== slot)); return; }
    if (inExtra) { f("extraSchedule", (form.extraSchedule||[]).filter(s => s !== slot)); return; }
    if ((form.schedule||[]).length < (form.contractedDays||2)) {
      f("schedule", [...(form.schedule||[]), slot]);
      return;
    }
    // Excedeu plano → pede confirmação de cobrança extra
    setExtraConfirm(slot);
  }

  function confirmExtra() {
    if (!extraConfirm) return;
    f("extraSchedule", [...(form.extraSchedule||[]), extraConfirm]);
    setExtraConfirm(null);
  }

  const totalSlots      = [...(form.schedule||[]), ...(form.extraSchedule||[])];
  const hasExtra        = (form.extraSchedule||[]).length > 0;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"white", borderRadius:20, width:"100%", maxWidth:500, maxHeight:"90vh", overflow:"auto", boxShadow:"0 24px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ background:"linear-gradient(135deg,#0369a1,#0891b2)", padding:"20px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", color:"white", borderRadius:"20px 20px 0 0" }}>
          <span style={{ fontWeight:800, fontSize:17 }}>{student?.id ? "✏️ Editar Aluno" : "➕ Cadastrar Aluno"}</span>
          <button onClick={onClose} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer" }}>✕</button>
        </div>
        <div style={{ padding:24, display:"flex", flexDirection:"column", gap:16 }}>
          {[["Nome Completo","text","name",form.name],["E-mail","email","email",form.email],["CPF","text","cpf",form.cpf],["Telefone (WhatsApp)","text","phone",form.phone]].map(([label,type,key,val]) => (
            <div key={key}>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>{label}</label>
              <input type={type} value={val} onChange={e => f(key, e.target.value)}
                style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }}
                onFocus={e => e.target.style.borderColor="#0891b2"} onBlur={e => e.target.style.borderColor="#e2e8f0"}
              />
            </div>
          ))}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Mensalidade (R$)</label>
              <input type="number" value={form.fee} onChange={e => f("fee", parseFloat(e.target.value))}
                style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
            </div>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Vencimento</label>
              <select value={form.dueDay} onChange={e => f("dueDay", parseInt(e.target.value))}
                style={{ width:"100%", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", background:"white", fontFamily:"inherit" }}>
                {[5,10,15,20,25,30].map(d => <option key={d} value={d}>Dia {d}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Nível</label>
              <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:4 }}>
                {LEVELS.map(l => {
                  const cfg = LEVEL_CONFIG[l];
                  const selected = form.level === l;
                  return (
                    <div key={l} onClick={() => f("level", l)} style={{
                      display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
                      border: selected ? `2px solid ${cfg.color}` : "2px solid #e2e8f0",
                      borderRadius:10, cursor:"pointer", background: selected ? cfg.bg : "white",
                      transition:"all 0.15s"
                    }}>
                      <span style={{ fontSize:18 }}>{cfg.emoji}</span>
                      <div>
                        <div style={{ fontSize:13, fontWeight:700, color: selected ? cfg.color : "#1e293b" }}>{l}</div>
                        <div style={{ fontSize:11, color:"#94a3b8" }}>
                          {l === "Iniciante" ? "Primeiros contatos com a água" : l === "Intermediário" ? "Domina os estilos básicos" : "Alto rendimento e técnica"}
                        </div>
                      </div>
                      {selected && <span style={{ marginLeft:"auto", color:cfg.color, fontSize:16 }}>✔</span>}
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Status da Matrícula</label>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {[
                  { value:"Pago",     emoji:"✅", label:"Pago",     sub:"Mensalidade em dia",          color:"#166534", bg:"#dcfce7", border:"#16a34a" },
                  { value:"Pendente", emoji:"🔴", label:"Pendente", sub:"Aguardando pagamento",         color:"#991b1b", bg:"#fee2e2", border:"#dc2626" },
                  { value:"Trancado", emoji:"🔒", label:"Trancado", sub:"Afastado temporariamente",     color:"#475569", bg:"#f1f5f9", border:"#94a3b8" },
                ].map(opt => {
                  const sel = form.status === opt.value;
                  return (
                    <div key={opt.value} onClick={() => f("status", opt.value)} style={{
                      display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
                      border: sel ? `2px solid ${opt.border}` : "2px solid #e2e8f0",
                      borderRadius:10, cursor:"pointer",
                      background: sel ? opt.bg : "white", transition:"all 0.15s"
                    }}>
                      <span style={{ fontSize:18 }}>{opt.emoji}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, fontWeight:700, color: sel ? opt.color : "#1e293b" }}>{opt.label}</div>
                        <div style={{ fontSize:11, color:"#94a3b8" }}>{opt.sub}</div>
                      </div>
                      {sel && <span style={{ color:opt.color, fontSize:16 }}>✔</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {form.status === "Pago" && (
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Data do Pagamento</label>
              <input type="date" value={form.payDate || ""} onChange={e => f("payDate", e.target.value)}
                style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
            </div>
          )}
          <div>
            <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Observações / Plano</label>
            <input type="text" value={form.obs} onChange={e => f("obs", e.target.value)} placeholder="Ex: TAFÁCIL, PIX, DINHEIRO"
              style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
          </div>
          {/* ── MODALIDADE E PLANO ─────────────────────────── */}
          <div style={{ borderTop:"2px solid #f1f5f9", paddingTop:16, display:"flex", flexDirection:"column", gap:14 }}>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:8 }}>
                🏷️ Modalidade
              </label>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {Object.keys(PLANOS).map(m => {
                  const sel = form.modalidade === m;
                  const icons = { "Sócio":"🤝", "Não Sócio":"👤", "Militar":"🎖️", "Bebê":"👶" };
                  return (
                    <div key={m} onClick={() => setModalidade(m)} style={{
                      padding:"8px 16px", borderRadius:10, cursor:"pointer",
                      border: sel ? "2px solid #0369a1" : "2px solid #e2e8f0",
                      background: sel ? "#dbeafe" : "white", transition:"all 0.15s",
                      fontSize:13, fontWeight:700, color: sel ? "#0369a1" : "#64748b",
                      display:"flex", alignItems:"center", gap:6
                    }}>
                      <span>{icons[m]}</span> {m}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:8 }}>
                📋 Frequência Semanal
              </label>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {Object.entries(PLANOS[form.modalidade]||{}).map(([key, val]) => {
                  const n = parseInt(key);
                  const sel = form.contractedDays === n;
                  return (
                    <div key={key} onClick={() => setContractedDays(n)} style={{
                      padding:"10px 16px", borderRadius:12, cursor:"pointer",
                      border: sel ? "2px solid #0369a1" : "2px solid #e2e8f0",
                      background: sel ? "#dbeafe" : "white", transition:"all 0.15s",
                      textAlign:"center", minWidth:80
                    }}>
                      <div style={{ fontSize:18, fontWeight:900, color: sel ? "#0369a1" : "#64748b" }}>{key}</div>
                      <div style={{ fontSize:11, fontWeight:700, color: sel ? "#0369a1" : "#94a3b8" }}>R$ {val}/mês</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Adicionais */}
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:8 }}>
                ➕ Adicionais
              </label>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {[
                  { key:"temMatricula",  label:"Matrícula", valor: TAXA_MATRICULA, icon:"📋" },
                  { key:"temExame",      label:"Exame Médico", valor: TAXA_EXAME, icon:"🩺" },
                  { key:"temBanhoLivre", label:"Banho Livre", valor: TAXA_BANHO_LIVRE, icon:"🚿" },
                ].map(({ key, label, valor, icon }) => {
                  const sel = form[key];
                  return (
                    <div key={key} onClick={() => toggleAdditional(key)} style={{
                      padding:"8px 14px", borderRadius:10, cursor:"pointer",
                      border: sel ? "2px solid #059669" : "2px solid #e2e8f0",
                      background: sel ? "#d1fae5" : "white", transition:"all 0.15s",
                      display:"flex", alignItems:"center", gap:6,
                      fontSize:12, fontWeight:700, color: sel ? "#065f46" : "#64748b"
                    }}>
                      <span>{icon}</span>
                      {label} <span style={{ color: sel?"#065f46":"#94a3b8", fontSize:11 }}>+R${valor}</span>
                      {sel && <span style={{ color:"#059669" }}>✔</span>}
                    </div>
                  );
                })}
              </div>
              {form.temBanhoLivre && (
                <div style={{ marginTop:8, padding:"8px 12px", background:"#f0fdf4", borderRadius:8, fontSize:11, color:"#166534" }}>
                  🚿 <strong>Banho Livre:</strong> {HORARIOS_BANHO.map(h => `${h.dias} (${h.horas})`).join(" • ")}
                </div>
              )}
            </div>

            {/* Resumo do valor */}
            <div style={{ background:"linear-gradient(135deg,#0369a1,#0891b2)", borderRadius:12, padding:"14px 18px", color:"white", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:11, opacity:0.85 }}>Total a cobrar</div>
                <div style={{ fontSize:22, fontWeight:900 }}>{fmt(form.fee||0)}</div>
                <div style={{ fontSize:10, opacity:0.75 }}>
                  {form.modalidade} · {form.contractedDays}x/sem
                  {form.temMatricula  ? " · Matrícula"    : ""}
                  {form.temExame      ? " · Exame"        : ""}
                  {form.temBanhoLivre ? " · Banho Livre"  : ""}
                </div>
              </div>
              <div style={{ fontSize:36, opacity:0.4 }}>💰</div>
            </div>

            <div style={{ fontSize:11, color:"#94a3b8" }}>
              ⚡ Aulas extras: <strong style={{ color:"#b45309" }}>R$ {TAXA_EXTRA} cada</strong> — registradas na aba Frequência.
            </div>
          </div>

          {/* ── GRADE DE HORÁRIOS ────────────────────────────── */}
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <div>
                <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.5px" }}>🗓️ Horários na Semana</label>
                <span style={{ fontSize:11, color:"#94a3b8" }}>Seg a Sex • 14h às 20h • Clique para marcar</span>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
                <span style={{ background:"#dbeafe", color:"#1d4ed8", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:800 }}>
                  📅 {(form.schedule||[]).length}/{form.contractedDays} plano
                </span>
                {hasExtra && (
                  <span style={{ background:"#fef9c3", color:"#854d0e", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:800 }}>
                    ⚡ +{(form.extraSchedule||[]).length} extra(s)
                  </span>
                )}
              </div>
            </div>

            {/* Legenda */}
            <div style={{ display:"flex", gap:12, marginBottom:10, flexWrap:"wrap" }}>
              {[
                { color:"#0369a1", bg:"#dbeafe", label:"Plano contratado" },
                { color:"#b45309", bg:"#fef9c3", label:"Aula extra (cobrada a mais)" },
                { color:"#94a3b8", bg:"#f1f5f9", label:"Disponível" },
              ].map(l => (
                <div key={l.label} style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <div style={{ width:14, height:14, borderRadius:4, background:l.bg, border:`2px solid ${l.color}` }} />
                  <span style={{ fontSize:10, color:"#64748b" }}>{l.label}</span>
                </div>
              ))}
            </div>

            {/* Tabela dia × hora */}
            <div style={{ overflowX:"auto" }}>
              <table style={{ borderCollapse:"separate", borderSpacing:4, width:"100%" }}>
                <thead>
                  <tr>
                    <th style={{ width:40, fontSize:10, color:"#94a3b8", fontWeight:700, textAlign:"center" }}>Hora</th>
                    {DAYS.map((d,i) => (
                      <th key={d} style={{ fontSize:11, fontWeight:800, color:"#1e293b", textAlign:"center", padding:"4px 2px" }}>
                        {d}<br/><span style={{ fontSize:9, fontWeight:400, color:"#94a3b8" }}>{DAYS_FULL[i].slice(0,3)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {HOURS.map(h => (
                    <tr key={h}>
                      <td style={{ fontSize:11, fontWeight:700, color:"#64748b", textAlign:"center", padding:"2px 4px", whiteSpace:"nowrap" }}>{h}</td>
                      {DAYS.map(d => {
                        const slot      = `${d}-${h}`;
                        const inFixed   = (form.schedule||[]).includes(slot);
                        const inExtra   = (form.extraSchedule||[]).includes(slot);
                        const isSelected = inFixed || inExtra;
                        return (
                          <td key={d} style={{ textAlign:"center", padding:2 }}>
                            <div
                              onClick={() => handleSlotClick(slot)}
                              title={inExtra ? "Aula extra (cobrada a mais) — clique para remover" : inFixed ? "Plano contratado — clique para remover" : "Clique para marcar"}
                              style={{
                                width:36, height:28, borderRadius:6, margin:"0 auto",
                                display:"flex", alignItems:"center", justifyContent:"center",
                                fontSize:10, fontWeight:700, cursor:"pointer",
                                background: inFixed  ? "#dbeafe"
                                          : inExtra  ? "#fef9c3"
                                          : "#f1f5f9",
                                color:      inFixed  ? "#1d4ed8"
                                          : inExtra  ? "#854d0e"
                                          : "#94a3b8",
                                border: inFixed  ? "2px solid #3b82f6"
                                      : inExtra  ? "2px solid #f59e0b"
                                      : "2px solid transparent",
                                transition:"all 0.12s",
                                boxShadow: inFixed  ? "0 2px 6px rgba(59,130,246,0.3)"
                                         : inExtra  ? "0 2px 6px rgba(245,158,11,0.3)"
                                         : "none"
                              }}
                            >
                              {inFixed ? "✔" : inExtra ? "⚡" : h.replace("h","")}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Chips — plano fixo */}
            {(form.schedule||[]).length > 0 && (
              <div style={{ marginTop:10 }}>
                <div style={{ fontSize:10, fontWeight:700, color:"#1d4ed8", marginBottom:4, textTransform:"uppercase", letterSpacing:"0.4px" }}>📅 Horários do Plano</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {(form.schedule||[]).map(slot => {
                    const [day, hour] = slot.split("-");
                    const dayIdx = DAYS.indexOf(day);
                    return (
                      <div key={slot} style={{ display:"flex", alignItems:"center", gap:4, background:"#dbeafe", color:"#1d4ed8", borderRadius:20, padding:"4px 10px", fontSize:11, fontWeight:700 }}>
                        <span>{DAYS_FULL[dayIdx]} {hour}</span>
                        <span onClick={() => f("schedule", (form.schedule||[]).filter(s => s !== slot))} style={{ cursor:"pointer", fontSize:12, color:"#60a5fa" }}>✕</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Chips — extras */}
            {(form.extraSchedule||[]).length > 0 && (
              <div style={{ marginTop:8 }}>
                <div style={{ fontSize:10, fontWeight:700, color:"#b45309", marginBottom:4, textTransform:"uppercase", letterSpacing:"0.4px" }}>⚡ Horários Extras (Cobrança Adicional)</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {(form.extraSchedule||[]).map(slot => {
                    const [day, hour] = slot.split("-");
                    const dayIdx = DAYS.indexOf(day);
                    return (
                      <div key={slot} style={{ display:"flex", alignItems:"center", gap:4, background:"#fef9c3", color:"#854d0e", borderRadius:20, padding:"4px 10px", fontSize:11, fontWeight:700 }}>
                        <span>⚡ {DAYS_FULL[dayIdx]} {hour}</span>
                        <span onClick={() => f("extraSchedule", (form.extraSchedule||[]).filter(s => s !== slot))} style={{ cursor:"pointer", fontSize:12, color:"#f59e0b" }}>✕</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Botão limpar tudo */}
            {totalSlots.length > 0 && (
              <button onClick={() => { f("schedule",[]); f("extraSchedule",[]); }}
                style={{ marginTop:10, background:"none", border:"1px solid #e2e8f0", borderRadius:20, padding:"4px 12px", fontSize:11, color:"#94a3b8", cursor:"pointer", fontFamily:"inherit" }}>
                🗑️ Limpar todos os horários
              </button>
            )}
          </div>

          {/* ── POP-UP CONFIRMAÇÃO AULA EXTRA ────────────────── */}
          {extraConfirm && (() => {
            const [day, hour] = extraConfirm.split("-");
            const dayIdx = DAYS.indexOf(day);
            return (
              <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
                <div style={{ background:"white", borderRadius:20, padding:28, maxWidth:380, width:"100%", boxShadow:"0 24px 80px rgba(0,0,0,0.4)", textAlign:"center" }}>
                  <div style={{ fontSize:44, marginBottom:12 }}>⚡</div>
                  <div style={{ fontSize:17, fontWeight:800, color:"#1e293b", marginBottom:8 }}>Aula Extra</div>
                  <div style={{ fontSize:13, color:"#64748b", lineHeight:1.6, marginBottom:20 }}>
                    O plano deste aluno é de <strong style={{ color:"#0369a1" }}>{form.contractedDays}x por semana</strong> e já está preenchido.<br/><br/>
                    Adicionar <strong style={{ color:"#b45309" }}>{DAYS_FULL[dayIdx]} às {hour}</strong> como aula extra implica em <strong>cobrança adicional</strong> para este aluno.<br/><br/>
                    Deseja prosseguir?
                  </div>
                  <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
                    <button onClick={() => setExtraConfirm(null)} style={{
                      flex:1, padding:"11px 0", borderRadius:12, border:"2px solid #e2e8f0",
                      background:"white", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:700, color:"#64748b"
                    }}>
                      Cancelar
                    </button>
                    <button onClick={confirmExtra} style={{
                      flex:1, padding:"11px 0", borderRadius:12, border:"none",
                      background:"linear-gradient(135deg,#b45309,#f59e0b)", color:"white",
                      cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:700,
                      boxShadow:"0 4px 14px rgba(245,158,11,0.4)"
                    }}>
                      ⚡ Sim, adicionar extra
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          <div style={{ display:"flex", gap:12, justifyContent:"flex-end", paddingTop:8, borderTop:"1px solid #f1f5f9" }}>
            <button onClick={onClose} style={{ padding:"10px 20px", borderRadius:10, border:"1px solid #e2e8f0", background:"white", cursor:"pointer", fontFamily:"inherit", fontSize:13, color:"#64748b" }}>Cancelar</button>
            <button onClick={() => onSave(form)} style={{ padding:"10px 24px", borderRadius:10, border:"none", background:"linear-gradient(135deg,#0369a1,#0891b2)", color:"white", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:700 }}>
              {student?.id ? "Salvar Alterações" : "Cadastrar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MODAL DESPESA
// ============================================================
function ExpenseModal({ onSave, onClose }) {
  const [form, setForm] = useState({ desc:"", amount:"", month: today().getMonth()+1 });
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"white", borderRadius:20, width:"100%", maxWidth:400, boxShadow:"0 24px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ background:"linear-gradient(135deg,#7f1d1d,#dc2626)", padding:"20px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", color:"white", borderRadius:"20px 20px 0 0" }}>
          <span style={{ fontWeight:800, fontSize:17 }}>💸 Lançar Despesa</span>
          <button onClick={onClose} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer" }}>✕</button>
        </div>
        <div style={{ padding:24, display:"flex", flexDirection:"column", gap:16 }}>
          <div>
            <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Descrição</label>
            <input value={form.desc} onChange={e => setForm(p => ({...p,desc:e.target.value}))} placeholder="Ex: Cloro HTH"
              style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Valor (R$)</label>
              <input type="number" value={form.amount} onChange={e => setForm(p => ({...p,amount:e.target.value}))} placeholder="0,00"
                style={{ width:"100%", boxSizing:"border-box", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
            </div>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Mês</label>
              <select value={form.month} onChange={e => setForm(p => ({...p,month:parseInt(e.target.value)}))}
                style={{ width:"100%", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", background:"white", fontFamily:"inherit" }}>
                {MONTHS_FULL.map((m,i) => <option key={i} value={i+1}>{m}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:12, justifyContent:"flex-end", paddingTop:8, borderTop:"1px solid #f1f5f9" }}>
            <button onClick={onClose} style={{ padding:"10px 20px", borderRadius:10, border:"1px solid #e2e8f0", background:"white", cursor:"pointer", fontFamily:"inherit", fontSize:13, color:"#64748b" }}>Cancelar</button>
            <button onClick={() => { if(form.desc && form.amount) onSave({...form, amount:parseFloat(form.amount), id:Date.now()}); }} style={{ padding:"10px 24px", borderRadius:10, border:"none", background:"linear-gradient(135deg,#7f1d1d,#dc2626)", color:"white", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:700 }}>Salvar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// KPI CARD
// ============================================================
function KpiCard({ icon, label, value, sub, accent }) {
  return (
    <div style={{ background:"white", borderRadius:16, padding:"20px 18px", boxShadow:"0 2px 12px rgba(0,0,0,0.07)", display:"flex", alignItems:"center", gap:14, border:"1px solid #f1f5f9" }}>
      <div style={{ width:48, height:48, borderRadius:14, background:accent+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{icon}</div>
      <div style={{ minWidth:0 }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.5px" }}>{label}</div>
        <div style={{ fontSize:20, fontWeight:900, color:"#0f172a", lineHeight:1.2, marginTop:2 }}>{value}</div>
        {sub && <div style={{ fontSize:11, color:accent, fontWeight:600, marginTop:2 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ============================================================
// DASHBOARD PRINCIPAL DE UMA UNIDADE
// ============================================================
function UnitDashboard({ unitId, unitName, onBack, onLogout }) {
  const storageKey = `acquaflow_${unitId}`;
  const baseAlunos = unitId === "aflitos" ? BASE_ALUNOS_AFLITOS : BASE_ALUNOS_PRIME;
  const baseGastos = unitId === "aflitos" ? BASE_GASTOS_AFLITOS : BASE_GASTOS_PRIME;

  const [students, setStudents] = useLocalStorage(`${storageKey}_students`, baseAlunos);
  const [gastos, setGastos] = useLocalStorage(`${storageKey}_gastos`, baseGastos);
  const [tab, setTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [studentModal, setStudentModal] = useState(null); // null | "new" | {student}
  const [expenseModal, setExpenseModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [attendDate, setAttendDate] = useState(new Date().toISOString().split("T")[0]);
  const [attendStudent, setAttendStudent] = useState(null);
  const [attendExtraPopup, setAttendExtraPopup] = useState(null);

  function showToast(msg, ok=true) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  }

  // ---- CÁLCULOS FINANCEIROS ----
  const mes = today().getMonth() + 1;
  const ativos  = students.filter(s => s.status !== "Trancado");
  const trancados = students.filter(s => s.status === "Trancado");
  const pagos = students.filter(s => s.status === "Pago");
  const pendentes = students.filter(s => s.status === "Pendente");
  const faturamento = pagos.reduce((a,s) => a + (s.fee||180), 0);
  const totalPendente = pendentes.reduce((a,s) => a + (s.fee||180), 0);
  const totalGastosMes = gastos.filter(g => g.month === mes).reduce((a,g) => a + g.amount, 0);
  const saldo = faturamento - totalGastosMes;

  // Frequência média
  const totalAulas = students.reduce((a,s) => a + s.attendance.length, 0);
  const maxAulas = students.length * 8; // ~8 aulas no mês
  const freqPct = maxAulas > 0 ? Math.round((totalAulas/maxAulas)*100) : 0;

  // Dados para gráfico mensal (simulado)
  const chartData = MONTHS.map((m,i) => {
    const isThisMes = i+1 === mes;
    const rec = isThisMes ? faturamento : Math.round(faturamento * (0.7 + Math.random()*0.5));
    const desp = isThisMes ? totalGastosMes : Math.round(totalGastosMes * (0.8 + Math.random()*0.4));
    return { name: m, Receitas: rec, Despesas: desp };
  });

  // Níveis
  const nivelData = ["Iniciante","Intermediário","Avançado"].map(l => ({
    name: l, value: students.filter(s => s.level === l).length
  }));

  // ---- ALUNOS FILTRADOS ----
  const filtered = students.filter(s => {
    const nameOk = s.name.toLowerCase().includes(search.toLowerCase());
    const statusOk = statusFilter === "Todos" || s.status === statusFilter;
    return nameOk && statusOk;
  });

  // ---- ALERTAS (vence em 5d / 1d atrasado) ----
  const alertStudents = students.filter(s => {
    if (s.status === "Pago" || s.status === "Trancado") return false;
    const a = getPaymentAlert(s);
    return a !== null;
  });

  // ---- SAVE STUDENT ----
  function saveStudent(form) {
    const cleanForm = {
      ...form,
      schedule:      form.schedule      || [],
      extraSchedule: form.extraSchedule || [],
      contractedDays: form.contractedDays || 2,
    };
    if (studentModal?.id) {
      setStudents(prev => prev.map(s => s.id === studentModal.id ? {...cleanForm, id:studentModal.id} : s));
      showToast("Aluno atualizado com sucesso!");
    } else {
      const newId = Math.max(0, ...students.map(s=>s.id||0)) + 1;
      setStudents(prev => [...prev, {...cleanForm, id:newId, attendance:[]}]);
      showToast("Aluno cadastrado com sucesso!");
    }
    setStudentModal(null);
  }

  function deleteStudent(id) {
    if (!window.confirm("Tem certeza que deseja excluir este aluno?")) return;
    setStudents(prev => prev.filter(s => s.id !== id));
    showToast("Aluno removido.");
  }

  function toggleLock(id) {
    setStudents(prev => prev.map(s => {
      if (s.id !== id) return s;
      if (s.status === "Trancado") {
        return {...s, status:"Pendente"};
      }
      return {...s, status:"Trancado", payDate:null};
    }));
    const st = students.find(s => s.id === id);
    showToast(st?.status === "Trancado" ? "Matrícula reativada!" : "Matrícula trancada.");
  }

  function toggleAttendance(studentId) {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      const has = s.attendance.includes(attendDate);
      const att = has ? s.attendance.filter(d => d !== attendDate) : [...s.attendance, attendDate];
      return {...s, attendance:att};
    }));
  }

  function saveExpense(exp) {
    setGastos(prev => [...prev, exp]);
    setExpenseModal(false);
    showToast("Despesa lançada!");
  }

  function deleteExpense(id) {
    setGastos(prev => prev.filter(g => g.id !== id));
    showToast("Despesa removida.");
  }

  const tabs = [
    { id:"dashboard", label:"📊 Dashboard" },
    { id:"students", label:`👥 Alunos (${students.length})` },
    { id:"attendance", label:"📅 Frequência" },
    { id:"finance", label:"💰 Financeiro" },
    { id:"alerts", label:`🔔 Alertas${alertStudents.length>0?` (${alertStudents.length})`:""}` },
  ];

  const unitColor = unitId === "aflitos" ? "#0369a1" : "#065f46";
  const unitGrad = unitId === "aflitos" ? "linear-gradient(135deg,#0c4a6e,#0369a1)" : "linear-gradient(135deg,#064e3b,#059669)";

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", background:"#f8fafc", fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
      {/* HEADER */}
      <header style={{ background:unitGrad, color:"white", padding:"0 24px", boxShadow:"0 4px 20px rgba(0,0,0,0.25)", zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:14, paddingBottom:6 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button onClick={onBack} style={{ background:"rgba(255,255,255,0.15)", border:"none", color:"white", borderRadius:10, padding:"6px 12px", cursor:"pointer", fontSize:13, fontFamily:"inherit" }}>← Unidades</button>
            <div>
              <div style={{ fontWeight:900, fontSize:20, letterSpacing:"-0.5px" }}>🏊 AcquaFlow</div>
              <div style={{ fontSize:11, opacity:0.8 }}>{unitName}</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={() => setStudentModal("new")} style={{ background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", color:"white", borderRadius:10, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>
              ➕ Novo Aluno
            </button>
            <button onClick={() => setExpenseModal(true)} style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"white", borderRadius:10, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
              💸 Despesa
            </button>
            <button onClick={onLogout} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.7)", cursor:"pointer", fontSize:13, fontFamily:"inherit" }}>Sair 🚪</button>
          </div>
        </div>
        {/* TABS */}
        <div style={{ display:"flex", gap:4, paddingBottom:0, overflowX:"auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding:"10px 16px", border:"none", cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:700,
              borderRadius:"10px 10px 0 0", whiteSpace:"nowrap",
              background: tab===t.id ? "white" : "transparent",
              color: tab===t.id ? unitColor : "rgba(255,255,255,0.75)",
              transition:"all 0.15s"
            }}>{t.label}</button>
          ))}
        </div>
      </header>

      {/* CONTENT */}
      <main style={{ flex:1, padding:24, maxWidth:1400, width:"100%", boxSizing:"border-box", margin:"0 auto" }}>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:16 }}>
              <KpiCard icon="💰" label="Faturamento Real" value={fmt(faturamento)} sub={`${pagos.length} alunos pagantes`} accent="#16a34a" />
              <KpiCard icon="⏰" label="Pendente / Em Aberto" value={fmt(totalPendente)} sub={`${pendentes.length} alunos pendentes`} accent="#dc2626" />
              <KpiCard icon="📉" label="Despesas do Mês" value={fmt(totalGastosMes)} sub={`${gastos.filter(g=>g.month===mes).length} lançamentos`} accent="#ea580c" />
              <KpiCard icon="💵" label="Saldo Líquido" value={fmt(saldo)} sub={saldo>=0?"✅ Positivo":"❌ Negativo"} accent={saldo>=0?"#16a34a":"#dc2626"} />
              <KpiCard icon="🎓" label="Total de Alunos" value={ativos.length} sub={`${trancados.length > 0 ? `🔒 ${trancados.length} trancado(s) • ` : ""}${nivelData.map(n=>`${n.name} ${n.value}`).join(" | ")}`} accent={unitColor} />
              <KpiCard icon="📅" label="Frequência Média" value={`${freqPct}%`} sub="Presença nas aulas do mês" accent="#7c3aed" />
            </div>

            {/* CHARTS */}
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16 }}>
              <div style={{ background:"white", borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:4 }}>Histórico de Caixa — 2026</div>
                <div style={{ fontSize:12, color:"#94a3b8", marginBottom:16 }}>Receitas vs Despesas por mês</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} margin={{ top:0, right:0, left:0, bottom:0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize:11, fill:"#94a3b8" }} />
                    <YAxis tick={{ fontSize:11, fill:"#94a3b8" }} tickFormatter={v=>`${(v/1000).toFixed(0)}k`} />
                    <Tooltip formatter={v => fmt(v)} />
                    <Legend wrapperStyle={{ fontSize:12 }} />
                    <Bar dataKey="Receitas" fill="#16a34a" radius={[4,4,0,0]} />
                    <Bar dataKey="Despesas" fill="#dc2626" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background:"white", borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:4 }}>Composição por Nível</div>
                <div style={{ fontSize:12, color:"#94a3b8", marginBottom:16 }}>Alunos por categoria</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={nivelData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({name,value})=>`${name}: ${value}`} labelLine={false}>
                      {nivelData.map((d) => <Cell key={d.name} fill={LEVEL_COLORS[d.name]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Status dos alunos */}
            <div style={{ background:"white", borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
              <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:16 }}>Situação dos Alunos — Mês Atual</div>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                {[
                  { label:"✅ Em dia", count:pagos.length, color:"#dcfce7", text:"#166534" },
                  { label:"🔴 Em atraso", count:students.filter(s=>s.status==="Pendente"&&daysOverdue(s.dueDay)>0).length, color:"#fee2e2", text:"#991b1b" },
                  { label:"⚠️ Vence em breve", count:students.filter(s=>s.status==="Pendente"&&daysUntilDue(s.dueDay)<=5&&daysOverdue(s.dueDay)===0).length, color:"#fef9c3", text:"#854d0e" },
                ].map(item => (
                  <div key={item.label} style={{ background:item.color, borderRadius:12, padding:"12px 20px", display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontSize:28, fontWeight:900, color:item.text }}>{item.count}</span>
                    <span style={{ fontSize:13, fontWeight:600, color:item.text }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ALUNOS */}
        {tab === "students" && (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Buscar aluno por nome..."
                style={{ flex:1, minWidth:200, padding:"10px 14px", border:"2px solid #e2e8f0", borderRadius:12, fontSize:13, outline:"none", fontFamily:"inherit" }} />
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                style={{ padding:"10px 14px", border:"2px solid #e2e8f0", borderRadius:12, fontSize:13, outline:"none", background:"white", fontFamily:"inherit" }}>
                <option value="Todos">Todos</option>
                <option value="Pago">✅ Em dia</option>
                <option value="Pendente">🔴 Pendente</option>
                <option value="Trancado">🔒 Trancados</option>
              </select>
              <span style={{ fontSize:12, color:"#94a3b8" }}>{filtered.length} de {students.length} alunos</span>
            </div>

            <div style={{ background:"white", borderRadius:16, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9", overflow:"hidden" }}>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:800 }}>
                  <thead>
                    <tr style={{ background:"#f8fafc", borderBottom:"2px solid #e2e8f0" }}>
                      {["Nome","Nível","Mensalidade","Vencimento","Freq.","Status","Contato","Ações"].map(h => (
                        <th key={h} style={{ padding:"12px 16px", fontSize:11, fontWeight:700, color:"#64748b", textAlign:"left", textTransform:"uppercase", letterSpacing:"0.5px", whiteSpace:"nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(s => (
                      <tr key={s.id} style={{ borderBottom:"1px solid #f1f5f9", transition:"background 0.1s", opacity: s.status === "Trancado" ? 0.55 : 1 }}
                        onMouseEnter={e => e.currentTarget.style.background="#f8fafc"}
                        onMouseLeave={e => e.currentTarget.style.background="white"}>
                        <td style={{ padding:"12px 16px", fontWeight:600, fontSize:13, color:"#1e293b" }}>{s.name}</td>
                        <td style={{ padding:"12px 16px" }}>
                          <span style={{ background: LEVEL_CONFIG[s.level]?.bg, color: LEVEL_CONFIG[s.level]?.color, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{LEVEL_CONFIG[s.level]?.label || s.level}</span>
                        </td>
                        <td style={{ padding:"12px 16px", fontWeight:700, fontSize:13 }}>{fmt(s.fee||180)}</td>
                        <td style={{ padding:"12px 16px", fontSize:12, color:"#64748b" }}>Dia {s.dueDay}</td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <div style={{ width:32, height:32, borderRadius:8, background:"#e0f2fe", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#0369a1" }}>
                              {s.attendance.length}
                            </div>
                            <span style={{ fontSize:10, color:"#94a3b8" }}>aulas</span>
                          </div>
                        </td>
                        <td style={{ padding:"12px 16px" }}><StatusBadge student={s} /></td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                            {s.phone && <span style={{ fontSize:11, color:"#64748b" }}>📞 {s.phone}</span>}
                            {s.email && <span style={{ fontSize:11, color:"#64748b", maxWidth:160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>✉ {s.email}</span>}
                            <WhatsAppBtn student={s} />
                            {((s.schedule||[]).length > 0 || (s.extraSchedule||[]).length > 0) && (
                              <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginTop:2 }}>
                                {(s.schedule||[]).map(slot => {
                                  const [day, hour] = slot.split("-");
                                  return <span key={slot} style={{ background:"#dbeafe", color:"#1d4ed8", borderRadius:4, padding:"1px 5px", fontSize:9, fontWeight:700 }}>{day} {hour}</span>;
                                })}
                                {(s.extraSchedule||[]).map(slot => {
                                  const [day, hour] = slot.split("-");
                                  return <span key={"x"+slot} style={{ background:"#fef9c3", color:"#854d0e", borderRadius:4, padding:"1px 5px", fontSize:9, fontWeight:700 }}>⚡{day} {hour}</span>;
                                })}
                                {(s.contractedDays) && (
                                  <span style={{ background:"#f1f5f9", color:"#64748b", borderRadius:4, padding:"1px 5px", fontSize:9, fontWeight:700 }}>
                                    Plano {s.contractedDays}x
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                            <button onClick={() => toggleLock(s.id)} title={s.status === "Trancado" ? "Reativar matrícula" : "Trancar matrícula"}
                              style={{ padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:11, fontWeight:700,
                                background: s.status === "Trancado" ? "#e0f2fe" : "#f1f5f9",
                                color: s.status === "Trancado" ? "#0369a1" : "#475569", fontFamily:"inherit" }}>
                              {s.status === "Trancado" ? "🔓 Reativar" : "🔒 Trancar"}
                            </button>
                            <button onClick={() => setStudentModal(s)} style={{ padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:11, background:"#eff6ff", color:"#1d4ed8", fontFamily:"inherit" }}>✏️ Editar</button>
                            <button onClick={() => deleteStudent(s.id)} style={{ padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:11, background:"#fff1f2", color:"#be123c", fontFamily:"inherit" }}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "attendance" && (() => {
          // Grade semanal por aluno — igual ao cadastro mas para marcar presença
          const s = students.find(st => st.id === attendStudent);

          // Calcula semana de referência a partir de attendDate
          function getWeekDates() {
            const base = new Date(attendDate + "T12:00");
            const dow  = base.getDay() === 0 ? 6 : base.getDay() - 1;
            const mon  = new Date(base); mon.setDate(base.getDate() - dow);
            const result = {};
            DAYS.forEach((d, i) => {
              const dt = new Date(mon); dt.setDate(mon.getDate() + i);
              result[d] = dt.toISOString().split("T")[0];
            });
            return result;
          }
          const weekDates = getWeekDates();

          // Chave de presença: "YYYY-MM-DD|Seg-15h"
          function slotKey(slot) {
            const day = slot.split("-")[0];
            return weekDates[day] + "|" + slot;
          }
          function isPresent(slot) {
            if (!s) return false;
            return (s.attendance||[]).includes(slotKey(slot));
          }
          function toggleSlot(slot) {
            if (!s) return;
            const key = slotKey(slot);
            const has = (s.attendance||[]).includes(key);
            if (has) {
              setStudents(prev => prev.map(st =>
                st.id !== s.id ? st : {...st, attendance: st.attendance.filter(e => e !== key)}
              ));
              return;
            }
            const planLimit = s.contractedDays || 2;
            const inPlanSlot = (s.schedule||[]).includes(slot);

            // Se é um slot do plano cadastrado, marca livremente (até o limite do plano)
            // Conta quantos slots do plano desta semana já estão marcados
            const weekKeys = Object.values(weekDates);
            const weekPresencas = (s.attendance||[]).filter(e =>
              e.includes("|") && weekKeys.some(wd => e.startsWith(wd + "|"))
            ).length;

            if (inPlanSlot) {
              // Slot do plano — sempre pode marcar (é o que foi contratado)
              setStudents(prev => prev.map(st =>
                st.id !== s.id ? st : {...st, attendance: [...(st.attendance||[]), key]}
              ));
              return;
            }

            // Slot fora do plano — conta total (plano + extras já marcados nesta semana)
            // Slots do plano contam mesmo sem estar marcados
            const planSlotsThisWeek = (s.schedule||[]).filter(sl => weekKeys.includes(weekDates[sl.split("-")[0]])).length;
            const extraMarcados = (s.attendance||[]).filter(e =>
              e.includes("|") && weekKeys.some(wd => e.startsWith(wd + "|"))
            ).filter(e => !(s.schedule||[]).some(sl => e === slotKey(sl))).length;

            // Total ocupado = slots do plano desta semana + extras já marcados
            const totalOcupado = planSlotsThisWeek + extraMarcados;

            if (totalOcupado >= planLimit) {
              setAttendExtraPopup({ student:s, slot, key });
            } else {
              setStudents(prev => prev.map(st =>
                st.id !== s.id ? st : {...st, attendance: [...(st.attendance||[]), key]}
              ));
            }
          }

          // Stats do aluno selecionado
          const mesRef    = attendDate.slice(0,7);
          const mesCount  = s ? (s.attendance||[]).filter(e => e.includes("|") && e.startsWith(mesRef)).length : 0;
          const planMax   = s ? (s.contractedDays||2)*4 : 0;
          const extraCount = Math.max(0, mesCount - planMax);
          const fixedSlots = s ? (s.schedule||[]) : [];
          const cfg        = s ? (LEVEL_CONFIG[s.level]||{}) : {};

          // Presentes hoje (para barra superior — compatível com formato antigo e novo)
          const hoje = attendDate;
          const presentesHoje = students.filter(st =>
            (st.attendance||[]).some(e => e === hoje || e.startsWith(hoje + "|"))
          );

          return (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

              {/* ── BARRA SUPERIOR ── */}
              <div style={{ background:"white", borderRadius:16, padding:"16px 20px",
                boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", marginBottom:4 }}>Aluno</div>
                    <select value={attendStudent||""} onChange={e => setAttendStudent(Number(e.target.value)||null)}
                      style={{ padding:"9px 14px", border:"2px solid #e2e8f0", borderRadius:10,
                        fontSize:13, outline:"none", background:"white", fontFamily:"inherit", minWidth:240 }}>
                      <option value="">— Selecione um aluno —</option>
                      {students.filter(st => st.status !== "Trancado").map(st => (
                        <option key={st.id} value={st.id}>{st.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", marginBottom:4 }}>Data de referência</div>
                    <input type="date" value={attendDate} onChange={e => setAttendDate(e.target.value)}
                      style={{ padding:"9px 14px", border:"2px solid #e2e8f0", borderRadius:10,
                        fontSize:13, outline:"none", fontFamily:"inherit", background:"#f8fafc" }} />
                  </div>
                  {s && (
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center", marginTop:4 }}>
                      <span style={{ background:cfg.bg, color:cfg.color, borderRadius:8, padding:"5px 12px", fontSize:12, fontWeight:700 }}>
                        {cfg.label}
                      </span>
                      <span style={{ background:"#dbeafe", color:"#1d4ed8", borderRadius:8, padding:"5px 12px", fontSize:12, fontWeight:700 }}>
                        📋 Plano {s.contractedDays||2}x/sem
                      </span>
                      <span style={{ background: mesCount <= planMax ? "#dcfce7" : "#fef9c3",
                        color: mesCount <= planMax ? "#166534" : "#854d0e",
                        borderRadius:8, padding:"5px 12px", fontSize:12, fontWeight:700 }}>
                        {mesCount <= planMax ? "✅" : "⚡"} {mesCount}/{planMax} aulas no mês
                      </span>
                      {extraCount > 0 && (
                        <span style={{ background:"#fef9c3", color:"#854d0e", borderRadius:8,
                          padding:"5px 12px", fontSize:12, fontWeight:800, border:"1px solid #f59e0b" }}>
                          ⚡ {extraCount} extra{extraCount>1?"s":""}  · R$ {extraCount * TAXA_EXTRA}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div style={{ marginTop:10, display:"flex", gap:8, alignItems:"center" }}>
                  <span style={{ fontSize:12, color:"#64748b" }}>
                    🗓️ Semana: {Object.values(weekDates)[0]} → {Object.values(weekDates)[4]}
                  </span>
                  <span style={{ fontSize:12, color:"#94a3b8" }}>•</span>
                  <span style={{ fontSize:12, color:"#64748b" }}>
                    ✅ {presentesHoje.length} presentes hoje
                  </span>
                </div>
              </div>

              {!s ? (
                <div style={{ background:"white", borderRadius:16, padding:48, textAlign:"center",
                  boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                  <div style={{ fontSize:48, marginBottom:10 }}>🏊</div>
                  <div style={{ fontSize:14, fontWeight:700, color:"#64748b" }}>
                    Selecione um aluno para registrar a frequência
                  </div>
                  <div style={{ fontSize:12, color:"#94a3b8", marginTop:6 }}>
                    Os horários do plano aparecem em azul. Clique para marcar presença.
                  </div>
                </div>
              ) : (
                <div style={{ display:"flex", gap:16, alignItems:"start", flexWrap:"wrap" }}>

                  {/* ── GRADE SEMANAL ── */}
                  <div style={{ flex:"1 1 500px", background:"white", borderRadius:16, padding:20,
                    boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>

                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14, flexWrap:"wrap", gap:8 }}>
                      <div>
                        <div style={{ fontWeight:800, fontSize:14, color:"#1e293b" }}>
                          🗓️ Semana — {s.name.split(" ").slice(0,2).join(" ")}
                        </div>
                        <div style={{ fontSize:11, color:"#94a3b8", marginTop:2 }}>
                          Clique para marcar ✅ presença. Azul = horário do plano.
                        </div>
                      </div>
                      {/* Legenda */}
                      <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                        {[
                          {bg:"#dbeafe", border:"#3b82f6", label:"Plano"},
                          {bg:"#0369a1", border:"#0369a1", label:"✅ Presente"},
                          {bg:"#f59e0b", border:"#f59e0b", label:"⚡ Extra"},
                          {bg:"#f1f5f9", border:"#e2e8f0", label:"Livre"},
                        ].map(l => (
                          <div key={l.label} style={{ display:"flex", alignItems:"center", gap:4 }}>
                            <div style={{ width:12, height:12, borderRadius:3, background:l.bg, border:`2px solid ${l.border}` }} />
                            <span style={{ fontSize:10, color:"#64748b" }}>{l.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ overflowX:"auto" }}>
                      <table style={{ borderCollapse:"separate", borderSpacing:4, width:"100%", minWidth:360 }}>
                        <thead>
                          <tr>
                            <th style={{ width:36, fontSize:10, color:"#94a3b8", fontWeight:700, textAlign:"center", paddingBottom:6 }}>Hora</th>
                            {DAYS.map((d) => (
                              <th key={d} style={{ fontSize:11, fontWeight:800, color:"#1e293b", textAlign:"center", padding:"0 2px 6px" }}>
                                {d}<br/>
                                <span style={{ fontSize:9, fontWeight:400, color:"#94a3b8" }}>
                                  {new Date(weekDates[d]+"T12:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}
                                </span>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {HOURS.map(h => (
                            <tr key={h}>
                              <td style={{ fontSize:11, fontWeight:700, color:"#64748b", textAlign:"center", paddingRight:4, whiteSpace:"nowrap" }}>{h}</td>
                              {DAYS.map(d => {
                                const slot      = `${d}-${h}`;
                                const inPlan    = fixedSlots.includes(slot);
                                const present   = isPresent(slot);
                                const isExtra   = present && !fixedSlots.includes(slot);
                                // Sem pré-coloração amarela — só colorir o que realmente aconteceu
                                let bg, borderC, txtC, icon;
                                if (present && inPlan)  { bg="#0369a1"; borderC="#0369a1"; txtC="white";   icon="✔"; }
                                else if (present)        { bg="#f59e0b"; borderC="#f59e0b"; txtC="white";   icon="⚡"; }
                                else if (inPlan)         { bg="#dbeafe"; borderC="#3b82f6"; txtC="#1d4ed8"; icon=h.replace("h",""); }
                                else                     { bg="white";   borderC="#e2e8f0"; txtC="#cbd5e1"; icon=h.replace("h",""); }

                                return (
                                  <td key={d} style={{ textAlign:"center", padding:3 }}>
                                    <div onClick={() => toggleSlot(slot)}
                                      title={present?"Clique para remover":inPlan?"Marcar presença (plano)":"Clique para marcar"}
                                      style={{
                                        width:40, height:32, borderRadius:7, margin:"0 auto",
                                        display:"flex", alignItems:"center", justifyContent:"center",
                                        fontSize:11, fontWeight:800, cursor:"pointer",
                                        background:bg, color:txtC,
                                        border:`2px solid ${borderC}`,
                                        transition:"all 0.12s",
                                        boxShadow: present?"0 2px 6px rgba(0,0,0,0.18)":"none",
                                        userSelect:"none",
                                      }}>
                                      {icon}
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* ── PAINEL LATERAL ── */}
                  <div style={{ flex:"0 0 280px", display:"flex", flexDirection:"column", gap:12 }}>

                    {/* Histórico do mês */}
                    <div style={{ background:"white", borderRadius:16, padding:18,
                      boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                      <div style={{ fontWeight:700, fontSize:13, color:"#1e293b", marginBottom:10 }}>
                        📋 Presenças — {MONTHS_FULL[new Date(attendDate+"T12:00").getMonth()]}
                      </div>
                      {(s.attendance||[]).filter(e => e.includes("|") && e.startsWith(mesRef)).length === 0 ? (
                        <div style={{ fontSize:12, color:"#94a3b8" }}>Nenhuma presença registrada este mês.</div>
                      ) : (
                        <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                          {(s.attendance||[]).filter(e => e.includes("|") && e.startsWith(mesRef))
                            .sort().map((entry, i) => {
                              const [date, slot] = entry.split("|");
                              const isEx = i >= planMax;
                              const dt = new Date(date+"T12:00").toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"});
                              return (
                                <span key={entry} style={{
                                  background: isEx ? "#fef9c3" : "#dbeafe",
                                  color:      isEx ? "#854d0e" : "#1d4ed8",
                                  border:     isEx ? "1px solid #f59e0b" : "1px solid #93c5fd",
                                  borderRadius:8, padding:"3px 8px", fontSize:10, fontWeight:700 }}>
                                  {isEx?"⚡ ":""}{dt} {slot ? slot.split("-")[1] : ""}
                                </span>
                              );
                            })}
                        </div>
                      )}
                      <div style={{ marginTop:10, fontSize:11, color:"#94a3b8" }}>
                        Plano: {s.contractedDays||2}x/sem · {planMax} aulas/mês · {mesCount} realizadas
                        {extraCount > 0 && (
                          <span style={{ color:"#854d0e", fontWeight:700 }}> · ⚡ {extraCount} extra{extraCount>1?"s":""} = R$ {extraCount*TAXA_EXTRA}</span>
                        )}
                      </div>
                    </div>

                    {/* Resumo financeiro extra */}
                    {extraCount > 0 && (
                      <div style={{ background:"linear-gradient(135deg,#b45309,#f59e0b)", borderRadius:16, padding:16, color:"white" }}>
                        <div style={{ fontWeight:800, fontSize:13, marginBottom:4 }}>⚡ Cobrar este mês</div>
                        <div style={{ fontSize:22, fontWeight:900 }}>R$ {extraCount * TAXA_EXTRA}</div>
                        <div style={{ fontSize:11, opacity:0.85 }}>{extraCount} aula{extraCount>1?"s":""} extra{extraCount>1?"s":""} × R$ {TAXA_EXTRA}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── POP-UP AULA EXTRA ── */}
              {attendExtraPopup && (
                <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", zIndex:2000,
                  display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
                  <div style={{ background:"white", borderRadius:20, padding:28, maxWidth:400, width:"100%",
                    boxShadow:"0 24px 80px rgba(0,0,0,0.4)", textAlign:"center" }}>
                    <div style={{ fontSize:52, marginBottom:6 }}>⚡</div>
                    <div style={{ fontSize:18, fontWeight:800, color:"#1e293b", marginBottom:12 }}>Aula Extra</div>
                    <div style={{ background:"#fef9c3", borderRadius:12, padding:"14px 18px",
                      marginBottom:16, border:"1px solid #f59e0b" }}>
                      <div style={{ fontSize:15, fontWeight:800, color:"#854d0e", marginBottom:6 }}>
                        {attendExtraPopup.student.name.split(" ").slice(0,2).join(" ")}
                      </div>
                      <div style={{ fontSize:13, color:"#92400e", lineHeight:1.8 }}>
                        <strong>{DAYS_FULL[DAYS.indexOf(attendExtraPopup.slot.split("-")[0])]}</strong> às <strong>{attendExtraPopup.slot.split("-")[1]}</strong><br/>
                        Plano: <strong>{attendExtraPopup.student.contractedDays||2}x por semana</strong><br/>
                        Valor da aula extra: <strong style={{ fontSize:16, color:"#b45309" }}>R$ {TAXA_EXTRA}</strong>
                      </div>
                    </div>
                    <div style={{ fontSize:13, color:"#64748b", lineHeight:1.6, marginBottom:22 }}>
                      Esta presença <strong style={{ color:"#b45309" }}>excede o plano contratado</strong> e implica em <strong>cobrança adicional de R$ {TAXA_EXTRA}</strong>.<br/>Deseja confirmar?
                    </div>
                    <div style={{ display:"flex", gap:10 }}>
                      <button onClick={() => setAttendExtraPopup(null)} style={{
                        flex:1, padding:"12px 0", borderRadius:12, border:"2px solid #e2e8f0",
                        background:"white", cursor:"pointer", fontFamily:"inherit",
                        fontSize:13, fontWeight:700, color:"#64748b" }}>
                        ✕ Cancelar
                      </button>
                      <button onClick={() => {
                        setStudents(prev => prev.map(st =>
                          st.id !== attendExtraPopup.student.id ? st
                          : {...st, attendance: [...(st.attendance||[]), attendExtraPopup.key]}
                        ));
                        setAttendExtraPopup(null);
                      }} style={{
                        flex:1, padding:"12px 0", borderRadius:12, border:"none",
                        background:"linear-gradient(135deg,#b45309,#f59e0b)",
                        color:"white", cursor:"pointer", fontFamily:"inherit",
                        fontSize:14, fontWeight:800,
                        boxShadow:"0 4px 18px rgba(245,158,11,0.5)" }}>
                        ⚡ Confirmar extra
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* FINANCEIRO / DRE */}
        {tab === "finance" && (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div style={{ display:"flex", justifyContent:"flex-end" }}>
              <button onClick={() => setExpenseModal(true)} style={{ padding:"10px 18px", borderRadius:12, border:"none", background:"linear-gradient(135deg,#7f1d1d,#dc2626)", color:"white", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" }}>
                ➕ Lançar Despesa
              </button>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {/* Receitas */}
              <div style={{ background:"white", borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:16 }}>💰 Receitas Recebidas</div>
                {pagos.length === 0 && <div style={{ color:"#94a3b8", fontSize:13 }}>Nenhum pagamento registrado.</div>}
                {pagos.map(s => (
                  <div key={s.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f1f5f9" }}>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:"#1e293b" }}>{s.name.split(" ").slice(0,2).join(" ")}</div>
                      <div style={{ fontSize:11, color:"#94a3b8" }}>{s.obs || "Pagamento"} • {s.payDate}</div>
                    </div>
                    <span style={{ fontWeight:800, color:"#16a34a", fontSize:14 }}>+{fmt(s.fee||180)}</span>
                  </div>
                ))}
                <div style={{ marginTop:12, paddingTop:12, borderTop:"2px solid #f0fdf4", display:"flex", justifyContent:"space-between", fontWeight:800, fontSize:15 }}>
                  <span style={{ color:"#064e3b" }}>Total Recebido</span>
                  <span style={{ color:"#16a34a" }}>{fmt(faturamento)}</span>
                </div>
              </div>

              {/* Despesas */}
              <div style={{ background:"white", borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9" }}>
                <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:16 }}>💸 Despesas Operacionais</div>
                {gastos.length === 0 && <div style={{ color:"#94a3b8", fontSize:13 }}>Nenhuma despesa lançada.</div>}
                {gastos.map(g => (
                  <div key={g.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f1f5f9" }}>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:"#1e293b" }}>{g.desc}</div>
                      <div style={{ fontSize:11, color:"#94a3b8" }}>{MONTHS_FULL[g.month-1]}</div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <span style={{ fontWeight:800, color:"#dc2626", fontSize:14 }}>-{fmt(g.amount)}</span>
                      <button onClick={() => deleteExpense(g.id)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, color:"#94a3b8" }}>🗑️</button>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop:12, paddingTop:12, borderTop:"2px solid #fff1f2", display:"flex", justifyContent:"space-between", fontWeight:800, fontSize:15 }}>
                  <span style={{ color:"#7f1d1d" }}>Total Despesas</span>
                  <span style={{ color:"#dc2626" }}>-{fmt(totalGastosMes)}</span>
                </div>
              </div>
            </div>

            {/* Saldo */}
            <div style={{ background: saldo>=0 ? "linear-gradient(135deg,#065f46,#16a34a)" : "linear-gradient(135deg,#7f1d1d,#dc2626)", borderRadius:16, padding:"24px 28px", color:"white", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:13, opacity:0.85 }}>Saldo Líquido do Mês</div>
                <div style={{ fontSize:32, fontWeight:900, letterSpacing:"-1px" }}>{fmt(Math.abs(saldo))}</div>
                <div style={{ fontSize:13, opacity:0.85 }}>{saldo>=0?"✅ Lucrativo no mês":"❌ Prejuízo no mês"}</div>
              </div>
              <div style={{ fontSize:60, opacity:0.3 }}>{saldo>=0?"📈":"📉"}</div>
            </div>
          </div>
        )}

        {/* ALERTAS */}
        {tab === "alerts" && (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:16, padding:"16px 20px" }}>
              <div style={{ fontWeight:700, fontSize:14, color:"#92400e" }}>ℹ️ Sobre as notificações por WhatsApp</div>
              <div style={{ fontSize:13, color:"#78350f", marginTop:6, lineHeight:1.6 }}>
                Os botões abaixo abrem o WhatsApp com uma mensagem pré-preenchida. Para automação completa (envio automático 5 dias antes do vencimento e 1 dia após), é necessária integração com a API do WhatsApp Business — entre em contato para configurar essa etapa.
              </div>
            </div>

            {alertStudents.length === 0 && (
              <div style={{ background:"#f0fdf4", borderRadius:16, padding:32, textAlign:"center", color:"#166534" }}>
                <div style={{ fontSize:40, marginBottom:8 }}>🎉</div>
                <div style={{ fontWeight:700, fontSize:16 }}>Tudo em dia!</div>
                <div style={{ fontSize:13, marginTop:4 }}>Nenhum aluno com vencimento próximo ou em atraso.</div>
              </div>
            )}

            {alertStudents.filter(s => getPaymentAlert(s)?.type === "overdue").length > 0 && (
              <div>
                <div style={{ fontWeight:700, fontSize:14, color:"#991b1b", marginBottom:10 }}>🔴 Alunos em Atraso</div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {alertStudents.filter(s => getPaymentAlert(s)?.type === "overdue").map(s => {
                    const a = getPaymentAlert(s);
                    return (
                      <div key={s.id} style={{ background:"white", borderRadius:14, padding:"16px 20px", border:"2px solid #fecaca", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
                        <div>
                          <div style={{ fontWeight:700, fontSize:14, color:"#1e293b" }}>{s.name}</div>
                          <div style={{ fontSize:12, color:"#64748b" }}>Vencimento dia {s.dueDay} • {s.level} • {fmt(s.fee||180)}</div>
                          <div style={{ fontSize:12, color:"#dc2626", fontWeight:700, marginTop:4 }}>⏰ {a.days} dia(s) em atraso</div>
                        </div>
                        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                          <WhatsAppBtn student={s} />
                          <button onClick={() => togglePayment(s.id)} style={{ padding:"7px 14px", borderRadius:10, border:"none", background:"#dcfce7", color:"#166534", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>✅ Marcar como Pago</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {alertStudents.filter(s => getPaymentAlert(s)?.type === "due_soon").length > 0 && (
              <div>
                <div style={{ fontWeight:700, fontSize:14, color:"#854d0e", marginBottom:10 }}>⚠️ Vence nos Próximos 5 Dias</div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {alertStudents.filter(s => getPaymentAlert(s)?.type === "due_soon").map(s => {
                    const a = getPaymentAlert(s);
                    return (
                      <div key={s.id} style={{ background:"white", borderRadius:14, padding:"16px 20px", border:"2px solid #fde68a", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
                        <div>
                          <div style={{ fontWeight:700, fontSize:14, color:"#1e293b" }}>{s.name}</div>
                          <div style={{ fontSize:12, color:"#64748b" }}>Vencimento dia {s.dueDay} • {s.level} • {fmt(s.fee||180)}</div>
                          <div style={{ fontSize:12, color:"#854d0e", fontWeight:700, marginTop:4 }}>📅 Vence em {a.days} dia(s)</div>
                        </div>
                        <WhatsAppBtn student={s} />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODALS */}
      {studentModal && (
        <StudentModal
          student={studentModal === "new" ? null : studentModal}
          onSave={saveStudent}
          onClose={() => setStudentModal(null)}
        />
      )}
      {expenseModal && <ExpenseModal onSave={saveExpense} onClose={() => setExpenseModal(false)} />}

      {/* TOAST */}
      {toast && (
        <div style={{
          position:"fixed", bottom:24, right:24, zIndex:9999,
          background: toast.ok ? "#065f46" : "#7f1d1d",
          color:"white", borderRadius:14, padding:"14px 20px",
          boxShadow:"0 8px 32px rgba(0,0,0,0.3)", fontSize:13, fontWeight:600,
          display:"flex", alignItems:"center", gap:8, animation:"fadeIn 0.2s"
        }}>
          {toast.ok?"✅":"❌"} {toast.msg}
        </div>
      )}
    </div>
  );
}

// ============================================================
// ROOT — CONTROLE DE ESTADO DE AUTENTICAÇÃO/NAVEGAÇÃO
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("login");
  const [selectedUnit, setSelectedUnit] = useState(null);

  function handleLogin() { setScreen("units"); }
  function handleSelectUnit(id) { setSelectedUnit(id); setScreen("dashboard"); }
  function handleBack() { setScreen("units"); setSelectedUnit(null); }
  function handleLogout() { setScreen("login"); setSelectedUnit(null); }

  const unitNames = { aflitos:"Unidade Aflitos — Náutico Recife", prime:"Prime Vida — Jaboatão dos Guararapes" };

  if (screen === "login") return <LoginPage onLogin={handleLogin} />;
  if (screen === "units") return <UnitSelector onSelect={handleSelectUnit} onLogout={handleLogout} />;
  return <UnitDashboard unitId={selectedUnit} unitName={unitNames[selectedUnit]} onBack={handleBack} onLogout={handleLogout} />;
}
