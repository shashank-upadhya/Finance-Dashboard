import { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } from "react";
import {
  ThemeProvider, createTheme, CssBaseline,
  Box, Drawer, AppBar, Toolbar, Typography, Chip, Divider,
  Card, CardContent, Grid, Avatar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TextField, InputAdornment, Button, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, MenuItem,
  List, ListItemButton, ListItemIcon, ListItemText,
  Tooltip as MuiTooltip, Snackbar, Alert, Skeleton,
  BottomNavigation, BottomNavigationAction,
  LinearProgress, Menu,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Receipt as ReceiptIcon,
  Insights as InsightsIcon,
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AccountBalanceWallet as WalletIcon,
  KeyboardArrowUp, KeyboardArrowDown,
  LightMode, DarkMode, FileDownload, Refresh,
  NotificationsNone as BellIcon,
} from "@mui/icons-material";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import logo from "../assets/zorvynfulllogolight.png";
import iconLogo from "../assets/zorvynlogolight.png";

const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

const dark = {
  bg: "#0d0f12", surface: "#161b22", surface2: "#1e242d",
  border: "rgba(255,255,255,0.07)", borderMd: "rgba(255,255,255,0.12)",
  text: "#f0f4f8", muted: "#64748b", muted2: "#94a3b8",
  green: "#4ade80", red: "#f87171", blue: "#60a5fa", yellow: "#fbbf24",
};
const light = {
  bg: "#f4f6f9", surface: "#ffffff", surface2: "#f0f2f5",
  border: "rgba(0,0,0,0.08)", borderMd: "rgba(0,0,0,0.16)",
  text: "#0f172a", muted: "#64748b", muted2: "#94a3b8",
  green: "#16a34a", red: "#dc2626", blue: "#2563eb", yellow: "#d97706",
};

const buildTheme = (mode) => {
  const C = mode === "dark" ? dark : light;
  return { C, muiTheme: createTheme({
    palette: {
      mode,
      primary:    { main: C.green },
      secondary:  { main: C.blue  },
      error:      { main: C.red   },
      warning:    { main: C.yellow },
      background: { default: C.bg, paper: C.surface },
      text:       { primary: C.text, secondary: C.muted },
      divider:    C.border,
    },
    typography: { fontFamily: "'DM Sans', 'Inter', sans-serif", allVariants: { color: C.text } },
    shape: { borderRadius: 12 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "html, body, #root": { height:"100%", width:"100%", margin:0, padding:0, overflow:"hidden", background:C.bg },
          "*": { boxSizing:"border-box" },
          "::-webkit-scrollbar": { width:4, height:4 },
          "::-webkit-scrollbar-track": { background:"transparent" },
          "::-webkit-scrollbar-thumb": { background: mode==="dark"?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.16)", borderRadius:2 },
          "input[type=date]::-webkit-calendar-picker-indicator": { filter: mode==="dark"?"invert(1) opacity(0.4)":"none" },
        },
      },
      MuiCard:      { styleOverrides: { root: { backgroundImage:"none", backgroundColor:C.surface, border:`1px solid ${C.border}`, borderRadius:12, transition:"box-shadow 0.2s, background 0.3s" } } },
      MuiPaper:     { styleOverrides: { root: { backgroundImage:"none", backgroundColor:C.surface } } },
      MuiDrawer:    { styleOverrides: { paper: { backgroundColor:C.surface, border:"none", borderRight:`1px solid ${C.border}`, transition:"width 0.25s cubic-bezier(.4,0,.2,1)" } } },
      MuiAppBar:    { styleOverrides: { root: { backgroundImage:"none", backgroundColor:C.bg, boxShadow:"none", borderBottom:`1px solid ${C.border}` } } },
      MuiDialog:    { styleOverrides: { paper: { backgroundImage:"none", backgroundColor:C.surface, border:`1px solid ${C.borderMd}` } } },
      MuiTableCell: { styleOverrides: { root: { borderColor: mode==="dark"?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)", color:C.text } } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { backgroundColor:C.surface2, color:C.text, fontSize:13, transition:"background 0.3s",
                  "& fieldset": { borderColor:C.border }, "&:hover fieldset": { borderColor:C.borderMd }, "&.Mui-focused fieldset": { borderColor:C.green } },
          input: { color:C.text, "&::placeholder": { color:C.muted, opacity:1 } },
        },
      },
      MuiInputLabel:  { styleOverrides: { root: { color:C.muted, fontSize:13 } } },
      MuiSelect:      { styleOverrides: { icon: { color:C.muted } } },
      MuiMenuItem:    { styleOverrides: { root: { backgroundColor:C.surface, color:C.text, fontSize:13, "&:hover": { backgroundColor: mode==="dark"?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)" }, "&.Mui-selected": { backgroundColor: mode==="dark"?"rgba(74,222,128,0.1)":"rgba(22,163,74,0.1)" } } } },
      MuiButton:      { styleOverrides: { root: { textTransform:"none", fontWeight:500, fontFamily:"'DM Sans',sans-serif" } } },
      MuiChip:        { styleOverrides: { root: { fontWeight:500 } } },
      MuiIconButton:  { styleOverrides: { root: { color:C.muted2, transition:"color 0.2s" } } },
      MuiDivider:     { styleOverrides: { root: { borderColor:C.border } } },
      MuiLinearProgress: { styleOverrides: { root: { borderRadius:4, height:7, backgroundColor: mode==="dark"?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)" } } },
      MuiBottomNavigation: { styleOverrides: { root: { backgroundColor:C.surface, borderTop:`1px solid ${C.border}`, height:58 } } },
      MuiBottomNavigationAction: { styleOverrides: {
        root: { color:C.muted, fontFamily:"'DM Sans',sans-serif", minWidth:60, "&.Mui-selected": { color:C.green } },
        label: { fontSize:"0.65rem", "&.Mui-selected": { fontSize:"0.68rem" } },
      }},
      MuiListItemButton: { styleOverrides: { root: {
        borderRadius:8, marginBottom:2, transition:"background 0.15s",
        "&.Mui-selected": { backgroundColor: mode==="dark"?"rgba(74,222,128,0.08)":"rgba(22,163,74,0.08)", color:C.green },
        "&.Mui-selected:hover": { backgroundColor: mode==="dark"?"rgba(74,222,128,0.14)":"rgba(22,163,74,0.14)" },
        "&:hover": { backgroundColor: mode==="dark"?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)" },
      }}},
    },
  })};
};

const SIDEBAR_FULL = 220;
const SIDEBAR_ICON = 64;
const LS_KEY_TXS   = "fin_transactions_v1";
const LS_KEY_MODE  = "fin_theme_mode";

const CAT_COLORS = {
  Food:"#f87171", Transport:"#60a5fa", Housing:"#a78bfa",
  Entertainment:"#fbbf24", Healthcare:"#34d399", Shopping:"#f472b6",
  Salary:"#4ade80", Freelance:"#22d3ee", Investment:"#818cf8", Other:"#94a3b8",
};
const CATEGORIES = ["Food","Transport","Housing","Entertainment","Healthcare","Shopping","Salary","Freelance","Investment","Other"];
const MONTHS     = ["2026-02","2026-03","2026-04"];
const MONTH_LBL  = { "2026-02":"Feb","2026-03":"Mar","2026-04":"Apr" };

const SEED = [
  { id:1,  date:"2026-04-01", description:"Monthly Salary",    category:"Salary",        type:"income",  amount:5200 },
  { id:2,  date:"2026-04-02", description:"Apartment Rent",    category:"Housing",       type:"expense", amount:1450 },
  { id:3,  date:"2026-04-03", description:"Zomato / Swiggy",   category:"Food",          type:"expense", amount:120  },
  { id:4,  date:"2026-04-05", description:"Uber rides",        category:"Transport",     type:"expense", amount:85   },
  { id:5,  date:"2026-04-07", description:"Netflix + Spotify", category:"Entertainment", type:"expense", amount:26   },
  { id:6,  date:"2026-04-08", description:"Freelance project", category:"Freelance",     type:"income",  amount:800  },
  { id:7,  date:"2026-04-10", description:"Grocery store",     category:"Food",          type:"expense", amount:210  },
  { id:8,  date:"2026-04-12", description:"Pharmacy",          category:"Healthcare",    type:"expense", amount:55   },
  { id:9,  date:"2026-04-14", description:"Dividend payout",   category:"Investment",    type:"income",  amount:340  },
  { id:10, date:"2026-04-15", description:"Amazon shopping",   category:"Shopping",      type:"expense", amount:180  },
  { id:11, date:"2026-04-16", description:"Restaurant dinner", category:"Food",          type:"expense", amount:95   },
  { id:12, date:"2026-04-18", description:"Metro card refill", category:"Transport",     type:"expense", amount:40   },
  { id:13, date:"2026-03-01", description:"Monthly Salary",    category:"Salary",        type:"income",  amount:5200 },
  { id:14, date:"2026-03-02", description:"Apartment Rent",    category:"Housing",       type:"expense", amount:1450 },
  { id:15, date:"2026-03-05", description:"Grocery store",     category:"Food",          type:"expense", amount:185  },
  { id:16, date:"2026-03-10", description:"Freelance project", category:"Freelance",     type:"income",  amount:600  },
  { id:17, date:"2026-03-14", description:"Gym membership",    category:"Healthcare",    type:"expense", amount:45   },
  { id:18, date:"2026-03-18", description:"Petrol",            category:"Transport",     type:"expense", amount:70   },
  { id:19, date:"2026-03-22", description:"Shopping spree",    category:"Shopping",      type:"expense", amount:320  },
  { id:20, date:"2026-03-28", description:"Stock dividends",   category:"Investment",    type:"income",  amount:280  },
  { id:21, date:"2026-02-01", description:"Monthly Salary",    category:"Salary",        type:"income",  amount:5200 },
  { id:22, date:"2026-02-03", description:"Apartment Rent",    category:"Housing",       type:"expense", amount:1450 },
  { id:23, date:"2026-02-06", description:"Grocery store",     category:"Food",          type:"expense", amount:200  },
  { id:24, date:"2026-02-12", description:"Movie tickets",     category:"Entertainment", type:"expense", amount:38   },
  { id:25, date:"2026-02-15", description:"Freelance project", category:"Freelance",     type:"income",  amount:950  },
  { id:26, date:"2026-02-18", description:"Doctor visit",      category:"Healthcare",    type:"expense", amount:120  },
  { id:27, date:"2026-02-20", description:"Petrol",            category:"Transport",     type:"expense", amount:60   },
  { id:28, date:"2026-02-25", description:"Online shopping",   category:"Shopping",      type:"expense", amount:140  },
];

const mockApi = {
  _store: null,
  _delay: (ms = 800) => new Promise((r) => setTimeout(r, ms)),

  async fetchTransactions() {
    await this._delay(900);
    if (Math.random() < 0.1) throw new Error("API_ERROR: Failed to fetch transactions");
    const saved = localStorage.getItem(LS_KEY_TXS);
    return saved ? JSON.parse(saved) : SEED;
  },

  async saveTransaction(tx) {
    await this._delay(400);
    return { ...tx, _savedAt: new Date().toISOString() };
  },

  async deleteTransaction(id) {
    await this._delay(300);
    return { deleted: id };
  },
};

const money = (n) =>
  "₹" + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits:2, maximumFractionDigits:2 });

const summarise = (txs) => {
  let inc = 0, exp = 0;
  txs.forEach((t) => t.type === "income" ? (inc += t.amount) : (exp += t.amount));
  return { income: inc, expense: exp, balance: inc - exp };
};
const monthTx = (txs, m) => txs.filter((t) => t.date.startsWith(m));

function useWindowWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

function exportCSV(transactions) {
  const headers = ["ID","Date","Description","Category","Type","Amount"];
  const rows = transactions.map((t) =>
    [t.id, t.date, `"${t.description}"`, t.category, t.type, t.amount].join(",")
  );
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type:"text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = `transactions_${new Date().toISOString().slice(0,10)}.csv`;
  a.click(); URL.revokeObjectURL(url);
}

function exportJSON(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], { type:"application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = `transactions_${new Date().toISOString().slice(0,10)}.json`;
  a.click(); URL.revokeObjectURL(url);
}

function ChartTip({ active, payload, label, C }) {
  if (!active || !payload?.length) return null;
  const items = payload.filter((p) => p.value !== 0);
  return (
    <div style={{ background:C.surface2, border:`1px solid ${C.borderMd}`, borderRadius:8,
                  padding:"8px 12px", fontSize:12, fontFamily:"'DM Sans',sans-serif", color:C.text }}>
      {label && <div style={{ color:C.muted2, marginBottom:4 }}>{label}</div>}
      {(items.length ? items : [payload[0]]).map((p,i) => (
        <div key={i} style={{ color:p.color||C.text }}>{p.name}: {money(p.value)}</div>
      ))}
    </div>
  );
}

const PieSlice = ({ cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill }) => {
  const r = Math.PI/180;
  const c = (a) => Math.cos(-a*r), s = (a) => Math.sin(-a*r);
  const la = endAngle - startAngle > 180 ? 1 : 0;
  const d = [
    `M ${cx+outerRadius*c(startAngle)} ${cy+outerRadius*s(startAngle)}`,
    `A ${outerRadius} ${outerRadius} 0 ${la} 0 ${cx+outerRadius*c(endAngle)} ${cy+outerRadius*s(endAngle)}`,
    `L ${cx+innerRadius*c(endAngle)} ${cy+innerRadius*s(endAngle)}`,
    `A ${innerRadius} ${innerRadius} 0 ${la} 1 ${cx+innerRadius*c(startAngle)} ${cy+innerRadius*s(startAngle)}`,
    "Z",
  ].join(" ");
  return <path d={d} fill={fill} stroke="none" />;
};

function SummaryCard({ label, value, color, Icon, loading }) {
  if (loading) return (
    <Card><CardContent sx={{ p:"18px 20px !important" }}>
      <Skeleton variant="text" width="60%" height={16} sx={{ mb:1.5 }} />
      <Skeleton variant="text" width="80%" height={32} />
    </CardContent></Card>
  );
  return (
    <Card sx={{ position:"relative", overflow:"hidden",
                "&:hover": { boxShadow:"0 4px 24px rgba(0,0,0,0.25)", transform:"translateY(-1px)" },
                transition:"transform 0.2s, box-shadow 0.2s" }}>
      {/* Fixed Background Blob */}
      <Box sx={{ position:"absolute", top:-20, right:-20, width:90, height:90, borderRadius:"50%", bgcolor:color, opacity:0.08 }} />
      
      <CardContent sx={{ p:"20px !important" }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
          <Typography sx={{ fontSize:12, color:"text.secondary", textTransform:"uppercase", letterSpacing:"0.8px", mt: 1 }}>
            {label}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: 2, bgcolor: `${color}1A`, color: color }}>
            <Icon sx={{ fontSize: 20 }} />
          </Box>
        </Box>
        <Typography sx={{ fontSize:26, fontWeight:400, fontFamily:"'DM Mono',monospace", letterSpacing:-1, color,
                          whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

function ChartCard({ title, sub, children, sx }) {
  return (
    <Card sx={{ height:"100%", display:"flex", flexDirection:"column", ...sx }}>
      <CardContent sx={{ flex:1, display:"flex", flexDirection:"column", p:"16px 20px !important" }}>
        <Typography sx={{ fontSize:13, fontWeight:500, color:"text.primary", mb:0.3 }}>{title}</Typography>
        <Typography sx={{ fontSize:11, color:"text.secondary", mb:1.5 }}>{sub}</Typography>
        {children}
      </CardContent>
    </Card>
  );
}

const EMPTY = { description:"", amount:"", date:new Date().toISOString().split("T")[0], type:"expense", category:"Food" };

function TxModal({ open, onClose, onSave, seed, saving }) {
  const [f, setF] = useState(EMPTY);
  useEffect(() => { if (open) setF(seed ? { ...seed, amount:String(seed.amount) } : EMPTY); }, [open, seed]);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]:e.target.value }));
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
      TransitionProps={{ timeout:250 }}>
      <DialogTitle sx={{ fontSize:15, fontWeight:500, pb:1 }}>
        {seed ? "Edit transaction" : "Add transaction"}
      </DialogTitle>
      <DialogContent sx={{ display:"flex", flexDirection:"column", gap:2, pt:"8px !important" }}>
        <TextField size="small" label="Description" value={f.description} onChange={set("description")} fullWidth placeholder="e.g. Netflix subscription" />
        <Box display="flex" gap={1.5}>
          <TextField size="small" label="Amount (₹)" type="number" value={f.amount} onChange={set("amount")} fullWidth />
          <TextField size="small" label="Date" type="date" value={f.date} onChange={set("date")} fullWidth slotProps={{ inputLabel: { shrink: true } }} />
        </Box>
        <Box display="flex" gap={1.5}>
          <FormControl size="small" fullWidth>
            <InputLabel>Type</InputLabel>
            <Select value={f.type} onChange={set("type")} label="Type">
              <MenuItem value="expense">Expense</MenuItem>
              <MenuItem value="income">Income</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" fullWidth>
            <InputLabel>Category</InputLabel>
            <Select value={f.category} onChange={set("category")} label="Category">
              {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px:3, pb:2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>Cancel</Button>
        <Button variant="contained" color="primary" disabled={saving}
          onClick={() => { if (!f.description.trim()||!f.amount||!f.date) return; onSave({...f,amount:parseFloat(f.amount)}); }}>
          {saving ? "Saving…" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function DashboardView({ transactions, loading, C }) {
  const w  = useWindowWidth();
  const sm = w < 600;

  const april = useMemo(() => monthTx(transactions, "2026-04"), [transactions]);
  const { income, expense, balance } = useMemo(() => summarise(april), [april]);

  const trendData = useMemo(() => {
    let b = 0;
    return [...transactions].sort((a,z)=>a.date.localeCompare(z.date)).map((t) => {
      b += t.type==="income" ? t.amount : -t.amount;
      return { date:t.date.slice(5), balance:Math.round(b) };
    });
  }, [transactions]);

  const donutData = useMemo(() => {
    const tot = {};
    transactions.filter((t)=>t.type==="expense").forEach((t)=>{ tot[t.category]=(tot[t.category]||0)+t.amount; });
    return Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,6)
      .map(([name,value])=>({ name, value:Math.round(value), fill:CAT_COLORS[name]||C.muted2 }));
  }, [transactions, C]);

  const barData = useMemo(()=>
    MONTHS.map((m)=>{
      const s = summarise(monthTx(transactions,m));
      return { month:MONTH_LBL[m], income:Math.round(s.income), expense:Math.round(s.expense) };
    }), [transactions]);

  const tip = (props) => <ChartTip {...props} C={C} />;
  
  // Adjusted base heights for better chart rendering
  const chartHeight = sm ? 200 : 240;

  return (
    <Box sx={{ animation:"fadeIn 0.35s ease", maxWidth: 1400, mx: "auto" }}>
      
      {/* 1. Summary Cards */}
      <Grid container spacing={2} mb={2.5}>
        {[
          { label:"Total Balance",    value:money(balance), color:C.blue,  Icon:WalletIcon       },
          { label:"Monthly Income",   value:money(income),  color:C.green, Icon:TrendingUpIcon   },
          { label:"Monthly Expenses", value:money(expense), color:C.red,   Icon:TrendingDownIcon },
        ].map((card)=>(
          <Grid size={{ xs:12, md:4 }} key={card.label}>
            <SummaryCard {...card} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* 2. Middle Row: Area Chart & Donut */}
      <Grid container spacing={2} mb={2.5} alignItems="stretch">
        <Grid size={{ xs:12, md:7 }}>
          <ChartCard title="Balance trend" sub="Running balance over time">
            {loading ? <Skeleton variant="rectangular" height={chartHeight} sx={{ borderRadius:2 }} /> : (
              <Box sx={{ height: chartHeight, width: '100%', mt: 1 }}>
                <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                  <AreaChart data={trendData} margin={{ top:4, right:8, left:0, bottom:0 }}>
                    <defs>
                      <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor={C.blue} stopOpacity={0.22} />
                        <stop offset="95%" stopColor={C.blue} stopOpacity={0}    />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                    <XAxis dataKey="date" tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} minTickGap={20} />
                    <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"₹"+Math.round(v/1000)+"k"} width={42} />
                    <Tooltip content={tip} cursor={{ stroke:"rgba(96,165,250,0.2)" }} />
                    <Area type="monotone" dataKey="balance" stroke={C.blue} strokeWidth={2} fill="url(#blueGrad)" dot={false} isAnimationActive={true} animationDuration={800} />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            )}
          </ChartCard>
        </Grid>

        <Grid size={{ xs:12, md:5 }}>
          <ChartCard title="Spending by category" sub="Expense breakdown">
            {loading ? <Skeleton variant="rectangular" height={chartHeight} sx={{ borderRadius:2 }} /> : (
              <Box display="flex" flexDirection="column" height="100%">
                <Box sx={{ flex: 1, minHeight: 180, width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                    <PieChart>
                      {/* Fixed Radius: Made the donut much larger! */}
                      <Pie data={donutData} cx="50%" cy="50%" innerRadius="55%" outerRadius="80%"
                        dataKey="value" paddingAngle={2} shape={PieSlice} isAnimationActive={true} animationDuration={700} />
                      <Tooltip content={tip} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
                <Box display="flex" flexWrap="wrap" justifyContent="center" gap={1} mt={2}>
                  {donutData.map((d)=>(
                    <Chip key={d.name} size="small" label={d.name}
                      sx={{ bgcolor:d.fill+"1A", color:d.fill, fontSize:"0.65rem", height:22, fontWeight: 500 }} />
                  ))}
                </Box>
              </Box>
            )}
          </ChartCard>
        </Grid>
      </Grid>

      {/* 3. Bottom Row: Bar Chart */}
      <ChartCard title="Monthly income vs expenses" sub="Last 3 months">
        <Box display="flex" gap={2} mb={2}>
          {[[C.green,"Income"],[C.red,"Expenses"]].map(([col,lbl])=>(
            <Box key={lbl} display="flex" alignItems="center" gap={0.8}>
              <Box sx={{ width:8, height:8, borderRadius:1, bgcolor:col }} />
              <Typography sx={{ fontSize:12, color:"text.secondary" }}>{lbl}</Typography>
            </Box>
          ))}
        </Box>
        {loading ? <Skeleton variant="rectangular" height={220} sx={{ borderRadius:2 }} /> : (
          /* Fixed Height Wrapper: This absolutely prevents the bars from overflowing the card */
          <Box sx={{ height: 220, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <BarChart data={barData} barCategoryGap="30%" barGap={6} margin={{ top:4, right:8, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"₹"+Math.round(v/1000)+"k"} width={42} />
                <Tooltip content={tip} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="income" fill={C.green} maxBarSize={40} radius={[4,4,0,0]} isAnimationActive={true} animationDuration={700} />
                <Bar dataKey="expense" fill={C.red} maxBarSize={40} radius={[4,4,0,0]} isAnimationActive={true} animationDuration={700} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </ChartCard>
    </Box>
  );
}

function TransactionsView({ transactions, role, onAdd, onEdit, onDelete, loading, C }) {
  const { toast } = useApp();
  const w  = useWindowWidth();
  const sm = w < 600;

  const [search, setSearch] = useState("");
  const [typeF,  setTypeF]  = useState("");
  const [catF,   setCatF]   = useState("");
  const [sk, setSk] = useState("date");
  const [sd, setSd] = useState(-1);
  const [exportAnchor, setExportAnchor] = useState(null);

  const cats = useMemo(()=>[...new Set(transactions.map((t)=>t.category))].sort(),[transactions]);
  const sort = (k)=>{ if(sk===k) setSd((d)=>-d); else{setSk(k);setSd(-1);} };

  const rows = useMemo(()=>{
    let list = transactions.filter((t)=>{
      if(typeF && t.type!==typeF) return false;
      if(catF  && t.category!==catF) return false;
      if(search && ![t.description,t.category].some((s)=>s.toLowerCase().includes(search.toLowerCase()))) return false;
      return true;
    });
    list.sort((a,b)=>{
      let av=a[sk],bv=b[sk];
      if(sk==="amount"){av=a.type==="income"?a.amount:-a.amount;bv=b.type==="income"?b.amount:-b.amount;}
      return av>bv?sd:av<bv?-sd:0;
    });
    return list;
  },[transactions,search,typeF,catF,sk,sd]);

  const hCell = {
    fontSize:"0.7rem", color:"text.secondary", textTransform:"uppercase",
    letterSpacing:"0.07em", fontWeight:500, whiteSpace:"nowrap",
    cursor:"pointer", userSelect:"none", py:1.2, px:2,
    borderBottom:`1px solid ${C.border}`,
  };
  const Arrow = ({ k }) => sk!==k ? null :
    sd===1 ? <KeyboardArrowUp sx={{ fontSize:13, verticalAlign:"middle" }} />
           : <KeyboardArrowDown sx={{ fontSize:13, verticalAlign:"middle" }} />;

  const handleExport = (format) => {
    format==="csv" ? exportCSV(rows) : exportJSON(rows);
    toast(`Exported ${rows.length} transactions as ${format.toUpperCase()}`, "success");
    setExportAnchor(null);
  };

  return (
    <Box sx={{ animation:"fadeIn 0.35s ease", maxWidth: 1400, mx: "auto" }}>
      <Card sx={{ mb:2 }}>
        <CardContent sx={{ py:"12px !important" }}>
          <Box display="flex" flexWrap="wrap" gap={1.5} alignItems="center" justifyContent="space-between">
            <Typography sx={{ fontSize:13, fontWeight:500 }}>All transactions</Typography>
            <Box display="flex" gap={1} flexWrap="wrap" alignItems="center">
              <TextField size="small" placeholder="Search…" value={search} onChange={(e)=>setSearch(e.target.value)}
                sx={{ width:sm?"100%":150 }}
                slotProps={{ 
                  input: { 
                    startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize:15, color:C.muted }} /></InputAdornment> 
                  } 
                }} 
              />
              <FormControl size="small" sx={{ minWidth:110 }}>
                <Select value={typeF} onChange={(e)=>setTypeF(e.target.value)} displayEmpty>
                  <MenuItem value="">All types</MenuItem>
                  <MenuItem value="income">Income</MenuItem>
                  <MenuItem value="expense">Expense</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth:130 }}>
                <Select value={catF} onChange={(e)=>setCatF(e.target.value)} displayEmpty>
                  <MenuItem value="">All categories</MenuItem>
                  {cats.map((c)=><MenuItem key={c} value={c}>{c}</MenuItem>)}
                </Select>
              </FormControl>

              {/* Export button */}
              <MuiTooltip title="Export data">
                <Button size="small" variant="outlined" color="inherit"
                  startIcon={<FileDownload sx={{ fontSize:15 }} />}
                  onClick={(e)=>setExportAnchor(e.currentTarget)}
                  sx={{ fontSize:12, borderColor:C.border, color:C.muted2 }}>
                  Export
                </Button>
              </MuiTooltip>
              <Menu anchorEl={exportAnchor} open={Boolean(exportAnchor)} onClose={()=>setExportAnchor(null)}>
                <MenuItem onClick={()=>handleExport("csv")}>Export as CSV</MenuItem>
                <MenuItem onClick={()=>handleExport("json")}>Export as JSON</MenuItem>
              </Menu>

              {role==="admin" && (
                <Button variant="contained" color="primary" size="small" startIcon={<AddIcon />} onClick={onAdd}>
                  Add
                </Button>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Card>
        {loading && <LinearProgress color="primary" sx={{ borderRadius:0 }} />}
        <Box sx={{ overflowX:"auto" }}>
          <Table size="small" sx={{ minWidth:500 }}>
            <TableHead>
              <TableRow>
                {[["date","Date"],["description","Description"],["category","Category"],["type","Type"],["amount","Amount"]].map(([k,l])=>(
                  <TableCell key={k} sx={hCell} onClick={()=>sort(k)}>{l}<Arrow k={k} /></TableCell>
                ))}
                {role==="admin" && <TableCell sx={{ ...hCell, cursor:"default" }}>Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? [...Array(5)].map((_,i)=>(
                <TableRow key={i}>
                  {[...Array(role==="admin"?6:5)].map((__,j)=>(
                    <TableCell key={j} sx={{ py:1.4, px:2 }}>
                      <Skeleton variant="text" width={j===1?140:70} />
                    </TableCell>
                  ))}
                </TableRow>
              )) : rows.length===0 ? (
                <TableRow>
                  <TableCell colSpan={role==="admin"?6:5} align="center" sx={{ py:6, color:C.muted, borderBottom:0 }}>
                    No transactions found
                  </TableCell>
                </TableRow>
              ) : rows.map((t)=>{
                const cc=CAT_COLORS[t.category]||C.muted2;
                const inc=t.type==="income";
                return (
                  <TableRow key={t.id}
                    sx={{ transition:"background 0.15s", "&:last-child td": { borderBottom:0 } }}>
                    <TableCell sx={{ fontFamily:"'DM Mono',monospace", fontSize:"0.72rem", color:C.muted, py:1.4, px:2 }}>{t.date}</TableCell>
                    <TableCell sx={{ fontSize:13, py:1.4, px:2 }}>{t.description}</TableCell>
                    <TableCell sx={{ py:1.4, px:2 }}>
                      <Chip size="small" label={t.category} sx={{ bgcolor:cc+"22", color:cc, fontSize:"0.62rem", height:20 }} />
                    </TableCell>
                    <TableCell sx={{ py:1.4, px:2 }}>
                      <Chip size="small" label={t.type}
                        sx={{ bgcolor:inc?"rgba(74,222,128,0.12)":"rgba(248,113,113,0.12)", color:inc?C.green:C.red, fontSize:"0.62rem", height:20 }} />
                    </TableCell>
                    <TableCell sx={{ fontFamily:"'DM Mono',monospace", fontWeight:500, color:inc?C.green:C.red, py:1.4, px:2 }}>
                      {inc?"+":"-"}{money(t.amount)}
                    </TableCell>
                    {role==="admin" && (
                      <TableCell sx={{ py:1.4, px:2 }}>
                        <Box display="flex" gap={0.5}>
                          <MuiTooltip title="Edit">
                            <IconButton size="small" onClick={()=>onEdit(t)} sx={{ color:C.muted2 }}>
                              <EditIcon sx={{ fontSize:15 }} />
                            </IconButton>
                          </MuiTooltip>
                          <MuiTooltip title="Delete">
                            <IconButton size="small" onClick={()=>onDelete(t.id)} sx={{ color:C.red }}>
                              <DeleteIcon sx={{ fontSize:15 }} />
                            </IconButton>
                          </MuiTooltip>
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>
      </Card>
    </Box>
  );
}


function InsightsView({ transactions, loading, C }) {
  const w  = useWindowWidth();
  const sm = w < 600;
  const momH = sm ? 190 : 220;
  const tip  = (props) => <ChartTip {...props} C={C} />;

  const catExp = useMemo(()=>{
    const tot={};
    transactions.filter((t)=>t.type==="expense").forEach((t)=>{ tot[t.category]=(tot[t.category]||0)+t.amount; });
    return tot;
  },[transactions]);

  const topCat  = useMemo(()=>Object.entries(catExp).sort((a,b)=>b[1]-a[1])[0],[catExp]);
  const sortedC = Object.entries(catExp).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const maxVal  = sortedC[0]?.[1]||1;

  const nets = useMemo(()=>
    MONTHS.map((m)=>{
      const s=summarise(monthTx(transactions,m));
      return { month:MONTH_LBL[m], net:Math.round(s.income-s.expense) };
    }),[transactions]);

  const avgSave  = Math.round(nets.reduce((a,b)=>a+b.net,0)/nets.length);
  const aprExp   = Math.round(summarise(monthTx(transactions,"2026-04")).expense);
  const marExp   = Math.round(summarise(monthTx(transactions,"2026-03")).expense);
  const expDelta = marExp>0 ? Math.round(((aprExp-marExp)/marExp)*100) : 0;

  const momData = nets.map((d)=>({ month:d.month, gain:d.net>=0?d.net:0, loss:d.net<0?Math.abs(d.net):0 }));

  const kpis = [
    { label:"Top spend category", val:topCat?topCat[0]:"—",  desc:topCat?money(topCat[1])+" total":"", color:C.red   },
    { label:"Avg monthly savings",  val:money(avgSave),          desc:"Over last 3 months",               color:C.green },
    { label:"Expense change",       val:(expDelta>0?"+":"")+expDelta+"%", desc:"Apr vs Mar",               color:expDelta>0?C.red:C.green },
  ];

  return (
    <Box sx={{ animation:"fadeIn 0.35s ease", maxWidth: 1400, mx: "auto" }}>
      <Grid container spacing={2} mb={2.5}>
        {kpis.map((k)=>(
          <Grid item xs={12} sm={4} key={k.label}>
            {loading ? (
              <Card><CardContent sx={{ p:"18px 20px !important" }}>
                <Skeleton width="60%" height={14} sx={{ mb:1 }} />
                <Skeleton width="80%" height={28} sx={{ mb:0.5 }} />
                <Skeleton width="50%" height={12} />
              </CardContent></Card>
            ) : (
              <Card sx={{ "&:hover": { transform:"translateY(-1px)", boxShadow:"0 4px 20px rgba(0,0,0,0.2)" }, transition:"transform 0.2s, box-shadow 0.2s" }}>
                <CardContent sx={{ p:"18px 20px !important" }}>
                  <Typography sx={{ fontSize:11, color:C.muted, textTransform:"uppercase", letterSpacing:"0.8px", mb:1 }}>{k.label}</Typography>
                  <Typography sx={{ fontSize:20, fontWeight:300, fontFamily:"'DM Mono',monospace", color:k.color, mb:0.5 }}>{k.val}</Typography>
                  <Typography sx={{ fontSize:11, color:C.muted }}>{k.desc}</Typography>
                </CardContent>
              </Card>
            )}
          </Grid>
        ))}
      </Grid>

      <ChartCard title="Month-over-month comparison" sub="Net savings per month" sx={{ mb:2.5 }}>
        {loading ? <Skeleton variant="rectangular" height={momH} sx={{ borderRadius:2 }} /> : (
          <Box sx={{ minHeight:momH }}>
            <ResponsiveContainer width="100%" height={momH} minWidth={1} minHeight={1}>
              <BarChart data={momData} barCategoryGap="45%" margin={{ top:4, right:8, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"₹"+Math.round(v/1000)+"k"} width={42} />
                <Tooltip content={tip} cursor={{ fill:"rgba(255,255,255,0.04)" }} />
                <Bar dataKey="gain" name="Net savings" fill={C.green} maxBarSize={48} stackId="s" isAnimationActive={true} animationDuration={700} />
                <Bar dataKey="loss" name="Net loss"    fill={C.red}   maxBarSize={48} stackId="s" isAnimationActive={true} animationDuration={700} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </ChartCard>

      <ChartCard title="Top spending categories" sub="Ranked by total spend">
        <Box display="flex" flexDirection="column" gap={1.8} mt={0.5}>
          {loading ? [...Array(4)].map((_,i)=>(
            <Box key={i}><Skeleton width="40%" height={14} sx={{ mb:0.7 }} /><Skeleton height={7} /></Box>
          )) : sortedC.map(([cat,val],i)=>{
            const c=CAT_COLORS[cat]||C.muted2;
            const pct=Math.round((val/maxVal)*100);
            return (
              <Box key={cat} sx={{ animation:`slideIn 0.3s ease ${i*0.06}s both` }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.7}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width:8, height:8, borderRadius:1, bgcolor:c }} />
                    <Typography sx={{ fontSize:12, color:"text.secondary" }}>{cat}</Typography>
                  </Box>
                  <Typography sx={{ fontSize:11, fontFamily:"'DM Mono',monospace", color:c }}>{money(val)}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={pct}
                  sx={{ "& .MuiLinearProgress-bar": { bgcolor:c, borderRadius:4, transition:"transform 1s ease" } }} />
              </Box>
            );
          })}
        </Box>
      </ChartCard>
    </Box>
  );
}


const NAV = [
  { id:"dashboard",    label:"Dashboard",    Icon:DashboardIcon },
  { id:"transactions", label:"Transactions", Icon:ReceiptIcon   },
  { id:"insights",     label:"Insights",     Icon:InsightsIcon  },
];

function Sidebar({ view, setView, collapsed, mode, C }) {
  return (
    <Box sx={{ height:"100%", display:"flex", flexDirection:"column" }}>
      <Box sx={{ height:64, display:"flex", alignItems:"center",
                 justifyContent:collapsed?"center":"flex-start",
                 px:collapsed?0:2.5, borderBottom:`1px solid ${C.border}` }}>
        <a href="https://zorvyn.org/" target="_blank" rel="noopener noreferrer" style={{ display:"flex", textDecoration: "none" }}>
          <img 
            src={collapsed ? iconLogo : logo} 
            alt="Zorvyn" 
            style={{ 
              height: collapsed ? 28 : 26,
              width: "auto", 
              objectFit: "contain", 
              filter: mode === "light" ? "invert(1)" : "none" 
            }} 
          />
        </a>
      </Box>

      <List dense sx={{ px:collapsed?0.5:1, pt:1.5, flex:1 }}>
        {NAV.map(({ id, label, Icon })=>{
          const active = view===id;
          return (
            <ListItemButton key={id} selected={active} onClick={()=>setView(id)}
              sx={{ justifyContent:collapsed?"center":"flex-start", px:1.5, py: 1.2 }}>
              <ListItemIcon sx={{ minWidth:collapsed?0:34, color:active?C.green:C.muted }}>
                <Icon sx={{ fontSize:22 }} />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText 
                  primary={label}
                  slotProps={{
                    primary: {
                      sx: { fontSize:"0.9rem", fontWeight:active?500:400, color:active?C.green:C.muted2 }
                    }
                  }} 
                />
              )}
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}


const KEYFRAMES = `
  @keyframes fadeIn   { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }
  @keyframes slideIn  { from { opacity:0; transform:translateX(-6px) } to { opacity:1; transform:translateX(0) } }
  @keyframes spin     { to { transform:rotate(360deg) } }
`;


export default function FinanceDashboard() {
  const w        = useWindowWidth();
  const isMobile = w < 600;
  const isTablet = w >= 600 && w < 960;

  const [mode, setMode] = useState(() => localStorage.getItem(LS_KEY_MODE) || "dark");
  const toggleMode = useCallback(() => {
    setMode((m) => { const next = m==="dark"?"light":"dark"; localStorage.setItem(LS_KEY_MODE, next); return next; });
  }, []);
  const { C, muiTheme } = useMemo(() => buildTheme(mode), [mode]);

  const [txs,     setTxs]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiErr,  setApiErr]  = useState(null);
  const [role,    setRole]    = useState("admin");
  const [view,    setView]    = useState("dashboard");
  const [modal,   setModal]   = useState({ open:false, seed:null });
  const [saving,  setSaving]  = useState(false);
  const [toast,   setToastState] = useState({ open:false, msg:"", sev:"success" });
  
  // Profile Menu State
  const [profileAnchor, setProfileAnchor] = useState(null);

  const uid = useRef(SEED.length + 1);

  const showToast = useCallback((msg, sev="success") => {
    setToastState({ open:true, msg, sev });
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setApiErr(null);
    try {
      const data = await mockApi.fetchTransactions();
      setTxs(data);
      uid.current = Math.max(...data.map((t)=>t.id), 0) + 1;
    } catch (e) {
      setApiErr(e.message);
      const saved = localStorage.getItem(LS_KEY_TXS);
      setTxs(saved ? JSON.parse(saved) : SEED);
      showToast("API unavailable — loaded from local cache", "warning");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { loadData(); }, [loadData]);

  /*Persist to localStorage on every change */
  useEffect(() => {
    if (!loading && txs.length > 0) {
      localStorage.setItem(LS_KEY_TXS, JSON.stringify(txs));
    }
  }, [txs, loading]);

  /* CRUD */
  const openAdd  = ()  => setModal({ open:true, seed:null });
  const openEdit = (t) => setModal({ open:true, seed:t    });
  const closeModal = () => setModal({ open:false, seed:null });

  const save = async (f) => {
    setSaving(true);
    try {
      const isEdit = !!modal.seed;
      const payload = isEdit ? { ...modal.seed, ...f } : { ...f, id:uid.current++ };
      await mockApi.saveTransaction(payload);
      setTxs((p) => isEdit ? p.map((t)=>t.id===modal.seed.id?payload:t) : [...p, payload]);
      showToast(isEdit ? "Transaction updated" : "Transaction added", "success");
      closeModal();
    } catch {
      showToast("Save failed — please retry", "error");
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    setTxs((p) => p.filter((t)=>t.id!==id));
    try {
      await mockApi.deleteTransaction(id);
      showToast("Transaction deleted", "info");
    } catch {
      showToast("Delete failed", "error");
    }
  };

  /* Layout*/
  const sidebarW  = isMobile ? 0 : isTablet ? SIDEBAR_ICON : SIDEBAR_FULL;
  const collapsed = isTablet;
  const viewLabel = NAV.find((n)=>n.id===view)?.label ?? "";

  const sharedProps = { C, loading };

  return (
    <AppCtx.Provider value={{ toast: showToast }}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <style>{KEYFRAMES}</style>

        <Box sx={{ display:"flex", width:"100vw", height:"100vh", overflow:"hidden", bgcolor:C.bg,
                   transition:"background 0.3s" }}>

          {/* Sidebar */}
          {!isMobile && (
            <Drawer variant="permanent"
              sx={{ width:sidebarW, flexShrink:0,
                    "& .MuiDrawer-paper": { width:sidebarW, overflow:"hidden" } }}>
              <Sidebar {...{ view, setView, collapsed, mode, C }} />
            </Drawer>
          )}

          {/* Main Content Area */}
          <Box sx={{ flex:1, minWidth:0, display:"flex", flexDirection:"column", overflow:"hidden" }}>

            <AppBar position="static" elevation={0}>
              <Toolbar sx={{ height: 64, px:{ xs:2, sm:3 } }}>
                
                {/* Left Side: Page Context */}
                <Box flex={1}>
                  <Typography sx={{ fontSize:18, fontWeight:500, lineHeight:1.2, color:C.text }}>{viewLabel}</Typography>
                  <Typography sx={{ fontSize:12, color:C.muted }}>April 2026</Typography>
                </Box>

                {/* Right Side: Global Actions */}
                <Box display="flex" alignItems="center" gap={1.5}>
                  
  
                  {!isMobile && (
                    <Chip label={role==="admin" ? "Admin Mode" : "Viewer Mode"} size="small"
                      sx={{ fontWeight:600, fontSize:"0.65rem", px: 0.5,
                            bgcolor:role==="admin"?"rgba(251,191,36,0.14)":"rgba(74,222,128,0.14)",
                            color:role==="admin"?C.yellow:C.green }} />
                  )}

                  {/* Theme Toggle */}
                  <MuiTooltip title={mode==="dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                    <IconButton size="small" onClick={toggleMode} sx={{ color:C.muted2, "&:hover": { color:C.yellow } }}>
                      {mode==="dark" ? <LightMode sx={{ fontSize:18 }} /> : <DarkMode sx={{ fontSize:18 }} />}
                    </IconButton>
                  </MuiTooltip>

                  {/* Profile Menu Trigger */}
                  <IconButton onClick={(e) => setProfileAnchor(e.currentTarget)} sx={{ ml: 0.5, p: 0 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: role==="admin" ? C.yellow : C.green, color: "#0d0f12", fontSize: 14, fontWeight: "bold" }}>
                      {role === "admin" ? "AD" : "VW"}
                    </Avatar>
                  </IconButton>

                  {/* Sleek Profile Dropdown */}
                  <Menu 
                    anchorEl={profileAnchor} 
                    open={Boolean(profileAnchor)} 
                    onClose={() => setProfileAnchor(null)}
                    transformOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    slotProps={{ paper: { sx: { mt: 1.5, minWidth: 180, bgcolor: C.surface, border: `1px solid ${C.borderMd}` } } }}
                  >
                    <Box sx={{ px: 2, py: 1.5 }}>
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>Zorvyn User</Typography>
                      <Typography sx={{ fontSize: 11, color: C.muted }}>user@zorvyn.io</Typography>
                    </Box>
                    <Divider sx={{ mb: 1 }} />
                    <MenuItem 
                      selected={role === "viewer"}
                      onClick={() => { setRole("viewer"); setProfileAnchor(null); showToast("Switched to Viewer Mode", "info"); }}
                      sx={{ fontSize: 13, py: 1 }}
                    >
                      Login as Viewer
                    </MenuItem>
                    <MenuItem 
                      selected={role === "admin"}
                      onClick={() => { setRole("admin"); setProfileAnchor(null); showToast("Switched to Admin Mode", "info"); }}
                      sx={{ fontSize: 13, py: 1 }}
                    >
                      Login as Admin
                    </MenuItem>
                  </Menu>

                </Box>
              </Toolbar>
            </AppBar>

            <Box sx={{ flex:1, overflow:"auto", p:{ xs:1.5, sm:2, md:3 },
                       pb:isMobile?"70px":{ xs:1.5, sm:2, md:3 } }}>
              {apiErr && (
                <Alert severity="warning" sx={{ mb:2, fontSize:12, maxWidth: 1400, mx: "auto" }} onClose={()=>setApiErr(null)}>
                  {apiErr} — showing cached data.
                </Alert>
              )}
              {view==="dashboard"    && <DashboardView    transactions={txs} {...sharedProps} />}
              {view==="transactions" && <TransactionsView transactions={txs} role={role} onAdd={openAdd} onEdit={openEdit} onDelete={del} {...sharedProps} />}
              {view==="insights"     && <InsightsView     transactions={txs} {...sharedProps} />}
            </Box>
          </Box>
        </Box>

        {/* Mobile bottom nav */}
        {isMobile && (
          <BottomNavigation value={view} onChange={(_,v)=>setView(v)}
            sx={{ position:"fixed", bottom:0, left:0, right:0, zIndex:muiTheme.zIndex.appBar }}>
            {NAV.map(({ id, label, Icon })=>(
              <BottomNavigationAction key={id} label={label} value={id} icon={<Icon />} />
            ))}
          </BottomNavigation>
        )}

        <TxModal open={modal.open} onClose={closeModal} onSave={save} seed={modal.seed} saving={saving} />
        
        <Snackbar open={toast.open} autoHideDuration={3500} onClose={()=>setToastState((p)=>({...p,open:false}))} anchorOrigin={{ vertical:"bottom", horizontal:"right" }}>
          <Alert severity={toast.sev} variant="filled" sx={{ fontSize:13 }} onClose={()=>setToastState((p)=>({...p,open:false}))}>
            {toast.msg}
          </Alert>
        </Snackbar>

      </ThemeProvider>
    </AppCtx.Provider>
  );
}