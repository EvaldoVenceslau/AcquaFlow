import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// ============================================================
// ⚠️  DADOS DE DEMONSTRAÇÃO — TODOS FICTÍCIOS
// Em produção estes arrays serão substituídos por chamadas
// ao banco de dados (ex: Supabase).
// ============================================================

const BASE_ALUNOS_AFLITOS = [
  { id: 1,  name: "ALUNO DEMO 01",  fee: 180, dueDay: 10, payDate: "2026-05-06", status: "Pago",     obs: "RECORRENTE",  email: "demo01@email.com", cpf: "000.000.000-01", phone: "81 90000-0001", level: "Iniciante",    attendance: ["2026-05-01","2026-05-04","2026-05-06","2026-05-08","2026-05-11","2026-05-13"] },
  { id: 2,  name: "ALUNO DEMO 02",  fee: 180, dueDay: 10, payDate: "2026-05-07", status: "Pago",     obs: "RECORRENTE",  email: "demo02@email.com", cpf: "000.000.000-02", phone: "81 90000-0002", level: "Iniciante",    attendance: ["2026-05-01","2026-05-04","2026-05-08","2026-05-11","2026-05-15"] },
  { id: 3,  name: "ALUNO DEMO 03",  fee: 180, dueDay: 10, payDate: null,         status: "Pendente", obs: "",             email: "demo03@email.com", cpf: "000.000.000-03", phone: "81 90000-0003", level: "Intermediário", attendance: ["2026-05-04","2026-05-11"] },
  { id: 4,  name: "ALUNO DEMO 04",  fee: 180, dueDay: 10, payDate: "2026-05-10", status: "Pago",     obs: "PIX",         email: "demo04@email.com", cpf: "",               phone: "",             level: "Intermediário", attendance: ["2026-05-04","2026-05-06","2026-05-11","2026-05-13"] },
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
const LEVEL_COLORS = { Iniciante: "#06b6d4", Intermediário: "#f59e0b", Avançado: "#10b981" };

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
  if (student.status === "Pago") return null;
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
  const [form, setForm] = useState(student || { name:"", fee:180, dueDay:10, status:"Pendente", payDate:"", obs:"", email:"", cpf:"", phone:"", level:"Iniciante", attendance:[] });
  const f = (k,v) => setForm(p => ({...p,[k]:v}));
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
              <select value={form.level} onChange={e => f("level", e.target.value)}
                style={{ width:"100%", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", background:"white", fontFamily:"inherit" }}>
                {["Iniciante","Intermediário","Avançado"].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display:"block", fontSize:11, fontWeight:700, color:"#475569", marginBottom:4, textTransform:"uppercase" }}>Status</label>
              <select value={form.status} onChange={e => f("status", e.target.value)}
                style={{ width:"100%", padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", background:"white", fontFamily:"inherit" }}>
                <option>Pago</option><option>Pendente</option>
              </select>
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

  function showToast(msg, ok=true) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  }

  // ---- CÁLCULOS FINANCEIROS ----
  const mes = today().getMonth() + 1;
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
    if (s.status === "Pago") return false;
    const a = getPaymentAlert(s);
    return a !== null;
  });

  // ---- SAVE STUDENT ----
  function saveStudent(form) {
    if (studentModal?.id) {
      setStudents(prev => prev.map(s => s.id === studentModal.id ? {...form, id:studentModal.id} : s));
      showToast("Aluno atualizado com sucesso!");
    } else {
      const newId = Math.max(0, ...students.map(s=>s.id||0)) + 1;
      setStudents(prev => [...prev, {...form, id:newId, attendance:[]}]);
      showToast("Aluno cadastrado com sucesso!");
    }
    setStudentModal(null);
  }

  function deleteStudent(id) {
    if (!window.confirm("Tem certeza que deseja excluir este aluno?")) return;
    setStudents(prev => prev.filter(s => s.id !== id));
    showToast("Aluno removido.");
  }

  function togglePayment(id) {
    setStudents(prev => prev.map(s => {
      if (s.id !== id) return s;
      const newStatus = s.status === "Pago" ? "Pendente" : "Pago";
      return {...s, status:newStatus, payDate: newStatus==="Pago" ? new Date().toISOString().split("T")[0] : null};
    }));
    showToast("Status atualizado!");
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
              <KpiCard icon="🎓" label="Total de Alunos" value={students.length} sub={`Nível: ${nivelData.map(n=>`${n.name} ${n.value}`).join(" | ")}`} accent={unitColor} />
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
                      {nivelData.map((d,i) => <Cell key={i} fill={Object.values(LEVEL_COLORS)[i]} />)}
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
              </select>
              <span style={{ fontSize:12, color:"#94a3b8" }}>{filtered.length} de {students.length} alunos</span>
            </div>

            <div style={{ background:"white", borderRadius:16, boxShadow:"0 2px 12px rgba(0,0,0,0.07)", border:"1px solid #f1f5f9", overflow:"hidden" }}>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:800 }}>
                  <thead>
                    <tr style={{ background:"#f8fafc", borderBottom:"2px solid #e2e8f0" }}>
                      {["Nome","Nível","Mensalidade","Vencimento","Status","Contato","Ações"].map(h => (
                        <th key={h} style={{ padding:"12px 16px", fontSize:11, fontWeight:700, color:"#64748b", textAlign:"left", textTransform:"uppercase", letterSpacing:"0.5px", whiteSpace:"nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(s => (
                      <tr key={s.id} style={{ borderBottom:"1px solid #f1f5f9", transition:"background 0.1s" }}
                        onMouseEnter={e => e.currentTarget.style.background="#f8fafc"}
                        onMouseLeave={e => e.currentTarget.style.background="white"}>
                        <td style={{ padding:"12px 16px", fontWeight:600, fontSize:13, color:"#1e293b" }}>{s.name}</td>
                        <td style={{ padding:"12px 16px" }}>
                          <span style={{ background:LEVEL_COLORS[s.level]+"22", color:LEVEL_COLORS[s.level], borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{s.level}</span>
                        </td>
                        <td style={{ padding:"12px 16px", fontWeight:700, fontSize:13 }}>{fmt(s.fee||180)}</td>
                        <td style={{ padding:"12px 16px", fontSize:12, color:"#64748b" }}>Dia {s.dueDay}</td>
                        <td style={{ padding:"12px 16px" }}><StatusBadge student={s} /></td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                            {s.phone && <span style={{ fontSize:11, color:"#64748b" }}>📞 {s.phone}</span>}
                            {s.email && <span style={{ fontSize:11, color:"#64748b", maxWidth:160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>✉ {s.email}</span>}
                            <WhatsAppBtn student={s} />
                          </div>
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", gap:6 }}>
                            <button onClick={() => togglePayment(s.id)} style={{ padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:11, fontWeight:700, background:s.status==="Pago"?"#fee2e2":"#dcfce7", color:s.status==="Pago"?"#dc2626":"#16a34a", fontFamily:"inherit" }}>
                              {s.status==="Pago"?"↩ Desfazer":"✅ Pago"}
                            </button>
                            <button onClick={() => setStudentModal(s)} style={{ padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:11, background:"#eff6ff", color:"#1d4ed8", fontFamily:"inherit" }}>✏️</button>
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

        {/* FREQUÊNCIA */}
        {tab === "attendance" && (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <label style={{ fontSize:13, fontWeight:700, color:"#475569" }}>📅 Dia letivo:</label>
                <input type="date" value={attendDate} onChange={e => setAttendDate(e.target.value)}
                  style={{ padding:"8px 12px", border:"2px solid #e2e8f0", borderRadius:10, fontSize:13, outline:"none", fontFamily:"inherit" }} />
              </div>
              <div style={{ display:"flex", gap:12 }}>
                {[
                  { label:`✅ Presentes: ${students.filter(s=>s.attendance.includes(attendDate)).length}`, color:"#dcfce7", text:"#166534" },
                  { label:`❌ Ausentes: ${students.filter(s=>!s.attendance.includes(attendDate)).length}`, color:"#fee2e2", text:"#991b1b" },
                  { label:`📊 ${students.length>0?Math.round(students.filter(s=>s.attendance.includes(attendDate)).length/students.length*100):0}%`, color:"#e0f2fe", text:"#0369a1" },
                ].map(b => (
                  <div key={b.label} style={{ background:b.color, color:b.text, borderRadius:10, padding:"8px 14px", fontSize:12, fontWeight:700 }}>{b.label}</div>
                ))}
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(240px,1fr))", gap:12 }}>
              {students.map(s => {
                const present = s.attendance.includes(attendDate);
                return (
                  <div key={s.id} onClick={() => toggleAttendance(s.id)} style={{
                    background: present ? "#f0fdf4" : "white",
                    border: `2px solid ${present ? "#16a34a" : "#e2e8f0"}`,
                    borderRadius:14, padding:"14px 16px", cursor:"pointer",
                    display:"flex", alignItems:"center", gap:12, transition:"all 0.15s",
                    boxShadow: present ? "0 2px 12px rgba(22,163,74,0.15)" : "0 1px 4px rgba(0,0,0,0.05)"
                  }}>
                    <div style={{ width:36, height:36, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, background:present?"#dcfce7":"#f1f5f9", flexShrink:0 }}>
                      {present?"✅":"⬜"}
                    </div>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontWeight:700, fontSize:12, color:"#1e293b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.name.split(" ").slice(0,3).join(" ")}</div>
                      <div style={{ fontSize:11, color:"#94a3b8" }}>{s.level} • {s.attendance.length} aulas</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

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
