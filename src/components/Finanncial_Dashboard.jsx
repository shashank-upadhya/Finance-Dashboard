import { useState, useEffect, useRef, useMemo } from "react";
import {
  ThemeProvider, createTheme, CssBaseline,
  Box, Drawer, AppBar, Toolbar, Typography, Chip, Divider,
  Card, CardContent, Grid, Avatar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TextField, InputAdornment, Button, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, MenuItem,
  List, ListItemButton, ListItemIcon, ListItemText,
  Tooltip as MuiTooltip,
  BottomNavigation, BottomNavigationAction,
  useMediaQuery, LinearProgress,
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
} from "@mui/icons-material";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import logo from "../assets/zorvynfulllogolight.png";

// Design Tokens
const C = {
  bg:       "#0d0f12",
  surface:  "#161b22",
  surface2: "#1e242d",
  border:   "rgba(255,255,255,0.07)",
  borderMd: "rgba(255,255,255,0.12)",
  text:     "#f0f4f8",
  muted:    "#64748b",
  muted2:   "#94a3b8",
  green:    "#4ade80",
  red:      "#f87171",
  blue:     "#60a5fa",
  yellow:   "#fbbf24",
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary:    { main: C.green },
    secondary:  { main: C.blue  },
    error:      { main: C.red   },
    warning:    { main: C.yellow },
    background: { default: C.bg, paper: C.surface },
    text:       { primary: C.text, secondary: C.muted },
    divider:    C.border,
  },
  typography: {
    fontFamily: "'DM Sans', 'Inter', sans-serif",
    allVariants: { color: C.text },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "html, body, #root": {
          height: "100%",
          width: "100%",
          margin: 0,
          padding: 0,
          overflow: "hidden",
          background: C.bg,
        },
        "*": { boxSizing: "border-box" },
        "::-webkit-scrollbar": { width: 4, height: 4 },
        "::-webkit-scrollbar-track": { background: "transparent" },
        "::-webkit-scrollbar-thumb": { background: "rgba(255,255,255,0.12)", borderRadius: 2 },
        "input[type=date]::-webkit-calendar-picker-indicator": { filter: "invert(1) opacity(0.4)" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: C.surface,
          border: `1px solid {C.border}`,
          borderRadius: 12,
        },
      },
    },
    MuiPaper:  { styleOverrides: { root: { backgroundImage: "none", backgroundColor: C.surface } } },
    MuiDrawer: { styleOverrides: { paper: { backgroundColor: C.surface, border: "none", borderRight: `1px solid ${C.border}` } } },
    MuiAppBar: { styleOverrides: { root: { backgroundImage: "none", backgroundColor: C.bg, boxShadow: "none", borderBottom: `1px solid ${C.border}` } } },
    MuiDialog: { styleOverrides: { paper: { backgroundImage: "none", backgroundColor: C.surface, border: `1px solid ${C.borderMd}` } } },
    MuiTableCell: { styleOverrides: { root: { borderColor: "rgba(255,255,255,0.05)", color: C.text } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: C.surface2,
          color: C.text,
          fontSize: 13,
          "& fieldset": { borderColor: C.border },
          "&:hover fieldset": { borderColor: C.borderMd },
          "&.Mui-focused fieldset": { borderColor: C.green },
        },
        input: { color: C.text, "&::placeholder": { color: C.muted, opacity: 1 } },
      },
    },
    MuiInputLabel:  { styleOverrides: { root: { color: C.muted, fontSize: 13 } } },
    MuiSelect:      { styleOverrides: { icon: { color: C.muted } } },
    MuiMenuItem:    { styleOverrides: { root: { backgroundColor: C.surface2, color: C.text, fontSize: 13, "&:hover": { backgroundColor: "rgba(255,255,255,0.06)" }, "&.Mui-selected": { backgroundColor: "rgba(74,222,128,0.1)" } } } },
    MuiButton:      { styleOverrides: { root: { textTransform: "none", fontWeight: 500, fontFamily: "'DM Sans', sans-serif" } } },
    MuiChip:        { styleOverrides: { root: { fontWeight: 500 } } },
    MuiIconButton:  { styleOverrides: { root: { color: C.muted2 } } },
    MuiDivider:     { styleOverrides: { root: { borderColor: C.border } } },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 4, height: 7, backgroundColor: "rgba(255,255,255,0.06)" },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: { root: { backgroundColor: C.surface, borderTop: `1px solid ${C.border}`, height: 58 } },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: { color: C.muted, fontFamily: "'DM Sans', sans-serif", minWidth: 60, "&.Mui-selected": { color: C.green } },
        label: { fontSize: "0.65rem", "&.Mui-selected": { fontSize: "0.68rem" } },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          marginBottom: 2,
          "&.Mui-selected": { backgroundColor: "rgba(74,222,128,0.08)", color: C.green },
          "&.Mui-selected:hover": { backgroundColor: "rgba(74,222,128,0.14)" },
          "&:hover": { backgroundColor: "rgba(255,255,255,0.04)" },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { "&:hover td": { backgroundColor: "rgba(255,255,255,0.02)" } },
      },
    },
  },
});

// Constants
const SIDEBAR_FULL = 220;
const SIDEBAR_ICON = 64;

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

// math helpers
const money = (n) =>
  "₹" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits:2, maximumFractionDigits:2 });

const summarise = (txs) => {
  let inc = 0, exp = 0;
  txs.forEach((t) => t.type === "income" ? (inc += t.amount) : (exp += t.amount));
  return { income: inc, expense: exp, balance: inc - exp };
};
const monthTx = (txs, m) => txs.filter((t) => t.date.startsWith(m));

// window width
function useWindowWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const items = payload.filter((p) => p.value !== 0);
  return (
    <div style={{
      background: C.surface2, border: `1px solid ${C.borderMd}`,
      borderRadius: 8, padding: "8px 12px", fontSize: 12,
      fontFamily: "'DM Sans', sans-serif", color: C.text,
    }}>
      {label && <div style={{ color: C.muted2, marginBottom: 4 }}>{label}</div>}
      {(items.length ? items : [payload[0]]).map((p, i) => (
        <div key={i} style={{ color: p.color || C.text }}>{p.name}: {money(p.value)}</div>
      ))}
    </div>
  );
};



function SummaryCard({ label, value, color, Icon }) {
  return (
    <Card sx={{ position: "relative", overflow: "hidden" }}>
      <Box sx={{ position:"absolute", top:-18, right:-18, width:72, height:72, borderRadius:"50%", bgcolor:color, opacity:0.08 }} />
      <CardContent sx={{ p:"18px 20px !important" }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={1.5}>
          <Typography sx={{ fontSize:11, color:C.muted, textTransform:"uppercase", letterSpacing:"0.8px", lineHeight:1.4 }}>
            {label}
          </Typography>
          <Avatar sx={{ width:34, height:34, bgcolor:color+"22", color }}>
            <Icon sx={{ fontSize:17 }} />
          </Avatar>
        </Box>
        <Typography sx={{ fontSize:22, fontWeight:300, fontFamily:"'DM Mono',monospace", letterSpacing:-1, color, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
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
        <Typography sx={{ fontSize:13, fontWeight:500, color:C.text, mb:0.3 }}>{title}</Typography>
        <Typography sx={{ fontSize:11, color:C.muted, mb:1.5 }}>{sub}</Typography>
        {children}
      </CardContent>
    </Card>
  );
}

// Transaction Model
const EMPTY = { description:"", amount:"", date:new Date().toISOString().split("T")[0], type:"expense", category:"Food" };

function TxModal({ open, onClose, onSave, seed }) {
  const [f, setF] = useState(EMPTY);
  useEffect(() => { if (open) setF(seed ? { ...seed, amount:String(seed.amount) } : EMPTY); }, [open, seed]);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]:e.target.value }));
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontSize:15, fontWeight:500, color:C.text, pb:1 }}>
        {seed ? "Edit transaction" : "Add transaction"}
      </DialogTitle>
      <DialogContent sx={{ display:"flex", flexDirection:"column", gap:2, pt:"8px !important" }}>
        <TextField size="small" label="Description" value={f.description} onChange={set("description")} fullWidth placeholder="e.g. Netflix subscription" />
        <Box display="flex" gap={1.5}>
          <TextField size="small" label="Amount (₹)" type="number" value={f.amount} onChange={set("amount")} fullWidth />
          <TextField size="small" label="Date" type="date" value={f.date} onChange={set("date")} fullWidth InputLabelProps={{ shrink:true }} />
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
        <Button onClick={onClose} sx={{ color:C.muted2 }}>Cancel</Button>
        <Button variant="contained" color="primary"
          onClick={() => { if(!f.description.trim()||!f.amount||!f.date) return; onSave({...f,amount:parseFloat(f.amount)}); }}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const PieSlice = ({ cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill }) => {
  const r = Math.PI / 180;
  const c = (a) => Math.cos(-a * r), s = (a) => Math.sin(-a * r);
  const la = endAngle - startAngle > 180 ? 1 : 0;
  const d = [
    `M ${cx + outerRadius*c(startAngle)} ${cy + outerRadius*s(startAngle)}`,
    `A ${outerRadius} ${outerRadius} 0 ${la} 0 ${cx + outerRadius*c(endAngle)} ${cy + outerRadius*s(endAngle)}`,
    `L ${cx + innerRadius*c(endAngle)} ${cy + innerRadius*s(endAngle)}`,
    `A ${innerRadius} ${innerRadius} 0 ${la} 1 ${cx + innerRadius*c(startAngle)} ${cy + innerRadius*s(startAngle)}`,
    "Z",
  ].join(" ");
  return <path d={d} fill={fill} stroke="none" />;
};

function DashboardView({ transactions }) {
  const w = useWindowWidth();
  const sm = w < 600;

  const april = useMemo(() => monthTx(transactions, "2026-04"), [transactions]);
  const { income, expense, balance } = useMemo(() => summarise(april), [april]);

  const trendData = useMemo(() => {
    let b = 0;
    return [...transactions].sort((a,z)=>a.date.localeCompare(z.date)).map((t)=>{
      b += t.type==="income" ? t.amount : -t.amount;
      return { date:t.date.slice(5), balance:Math.round(b) };
    });
  }, [transactions]);

  const donutData = useMemo(() => {
    const tot = {};
    transactions.filter((t)=>t.type==="expense").forEach((t)=>{ tot[t.category]=(tot[t.category]||0)+t.amount; });
    return Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,6)
      .map(([name,value])=>({ name, value:Math.round(value), fill:CAT_COLORS[name]||C.muted2 }));
  }, [transactions]);

  const barData = useMemo(()=>
    MONTHS.map((m)=>{
      const s = summarise(monthTx(transactions,m));
      return { month:MONTH_LBL[m], income:Math.round(s.income), expense:Math.round(s.expense) };
    }), [transactions]);

  const trendH = sm ? 180 : 200;
  const donutH = sm ? 160 : 170;
  const barH   = sm ? 200 : 210;

  return (
    <Box>
      <Grid container spacing={2} mb={2.5}>
        {[
          { label:"Total Balance",    value:money(balance), color:C.blue,  Icon:WalletIcon       },
          { label:"Monthly Income",   value:money(income),  color:C.green, Icon:TrendingUpIcon   },
          { label:"Monthly Expenses", value:money(expense), color:C.red,   Icon:TrendingDownIcon },
        ].map((card)=>(
          <Grid size={{ xs: 12, sm: 4 }} key={card.label}>
            <SummaryCard {...card} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} mb={2.5} alignItems="stretch">
        <Grid size={{ xs: 12, md: 7 }}>
          <ChartCard title="Balance trend" sub="Running balance over time">
            <Box sx={{ flex:1, minHeight:trendH }}>
              <ResponsiveContainer width="100%" height={trendH}>
                <AreaChart data={trendData} margin={{ top:4, right:8, left:0, bottom:0 }}>
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={C.blue} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={C.blue} stopOpacity={0}    />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  {/* Fixed squished dates by using minTickGap */}
                  <XAxis dataKey="date" tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} minTickGap={20} />
                  <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"$"+Math.round(v/1000)+"k"} width={38} />
                  <Tooltip content={<ChartTip />} cursor={{ stroke:"rgba(255,255,255,0.06)" }} />
                  <Area type="monotone" dataKey="balance" name="Balance" stroke={C.blue} strokeWidth={2} fill="url(#blueGrad)" dot={false} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </ChartCard>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <ChartCard title="Spending by category" sub="Expense breakdown">
            <Box sx={{ minHeight:donutH }}>
              <ResponsiveContainer width="100%" height={donutH}>
                <PieChart>
                  <Pie data={donutData} cx="50%" cy="50%" innerRadius={sm?38:44} outerRadius={sm?58:66} dataKey="value" paddingAngle={2} shape={PieSlice} isAnimationActive={false} />
                  <Tooltip content={<ChartTip />} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box display="flex" flexWrap="wrap" gap={0.8} mt={1}>
              {donutData.map((d)=>(
                <Chip key={d.name} size="small" label={d.name} sx={{ bgcolor:d.fill+"22", color:d.fill, fontSize:"0.62rem", height:20 }} />
              ))}
            </Box>
          </ChartCard>
        </Grid>
      </Grid>

      <ChartCard title="Monthly income vs expenses" sub="Last 3 months">
        <Box display="flex" gap={2} mb={1.2}>
          {[[C.green,"Income"],[C.red,"Expenses"]].map(([col,lbl])=>(
            <Box key={lbl} display="flex" alignItems="center" gap={0.8}>
              <Box sx={{ width:8, height:8, borderRadius:1, bgcolor:col }} />
              <Typography sx={{ fontSize:11, color:C.muted2 }}>{lbl}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ minHeight:barH }}>
          <ResponsiveContainer width="100%" height={barH}>
            <BarChart data={barData} barCategoryGap="30%" barGap={4} margin={{ top:4, right:8, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"₹"+Math.round(v/1000)+"k"} width={38} />
              <Tooltip content={<ChartTip />} cursor={{ fill:"rgba(255,255,255,0.04)" }} />
              {/* Removed buggy radius prop, added isAnimationActive=false */}
              <Bar dataKey="income"  name="Income"   fill={C.green} maxBarSize={48} isAnimationActive={false} />
              <Bar dataKey="expense" name="Expenses" fill={C.red}   maxBarSize={48} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </ChartCard>
    </Box>
  );
}

/* ─── Transactions View ──────────────────────────────────────────────────── */
function TransactionsView({ transactions, role, onAdd, onEdit, onDelete }) {
  const w = useWindowWidth();
  const sm = w < 600;
  const [search, setSearch] = useState("");
  const [typeF,  setTypeF]  = useState("");
  const [catF,   setCatF]   = useState("");
  const [sk, setSk] = useState("date");
  const [sd, setSd] = useState(-1);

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
    fontSize:"0.7rem", color:C.muted, textTransform:"uppercase",
    letterSpacing:"0.07em", fontWeight:500, whiteSpace:"nowrap",
    cursor:"pointer", userSelect:"none", py:1.2, px:2,
    borderBottom:`1px solid ${C.border}`,
  };
  const Arrow = ({ k }) => sk!==k ? null :
    sd===1 ? <KeyboardArrowUp sx={{ fontSize:13, verticalAlign:"middle" }} />
           : <KeyboardArrowDown sx={{ fontSize:13, verticalAlign:"middle" }} />;

  return (
    <Box>
      <Card sx={{ mb:2 }}>
        <CardContent sx={{ py:"12px !important" }}>
          <Box display="flex" flexWrap="wrap" gap={1.5} alignItems="center" justifyContent="space-between">
            <Typography sx={{ fontSize:13, fontWeight:500, color:C.text }}>All transactions</Typography>
            <Box display="flex" gap={1} flexWrap="wrap" alignItems="center">
              <TextField size="small" placeholder="Search…" value={search}
                onChange={(e)=>setSearch(e.target.value)}
                sx={{ width:sm?"100%":150 }}
                InputProps={{ startAdornment:<InputAdornment position="start"><SearchIcon sx={{ fontSize:15, color:C.muted }} /></InputAdornment> }}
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
              {rows.length===0 ? (
                <TableRow>
                  <TableCell colSpan={role==="admin"?6:5} align="center"
                    sx={{ py:6, color:C.muted, borderBottom:0 }}>
                    No transactions found
                  </TableCell>
                </TableRow>
              ) : rows.map((t)=>{
                const cc=CAT_COLORS[t.category]||C.muted2;
                const inc=t.type==="income";
                return (
                  <TableRow key={t.id}>
                    <TableCell sx={{ fontFamily:"'DM Mono',monospace", fontSize:"0.72rem", color:C.muted, py:1.4, px:2 }}>{t.date}</TableCell>
                    <TableCell sx={{ fontSize:13, py:1.4, px:2 }}>{t.description}</TableCell>
                    <TableCell sx={{ py:1.4, px:2 }}>
                      <Chip size="small" label={t.category} sx={{ bgcolor:cc+"22", color:cc, fontSize:"0.62rem", height:20 }} />
                    </TableCell>
                    <TableCell sx={{ py:1.4, px:2 }}>
                      <Chip size="small" label={t.type}
                        sx={{ bgcolor:inc?"rgba(74,222,128,0.12)":"rgba(248,113,113,0.12)",
                              color:inc?C.green:C.red, fontSize:"0.62rem", height:20 }} />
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

function InsightsView({ transactions }) {
  const w    = useWindowWidth();
  const sm   = w < 600;
  const momH = sm ? 190 : 220;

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

  const momData = nets.map((d)=>({
    month: d.month,
    gain:  d.net>=0 ? d.net        : 0,
    loss:  d.net<0  ? Math.abs(d.net) : 0,
  }));

  const kpis = [
    { label:"Top spend category", val:topCat?topCat[0]:"—",  desc:topCat?money(topCat[1])+" total":"", color:C.red   },
    { label:"Avg monthly savings",  val:money(avgSave),          desc:"Over last 3 months",               color:C.green },
    { label:"Expense change",       val:(expDelta>0?"+":"")+expDelta+"%", desc:"Apr vs Mar",               color:expDelta>0?C.red:C.green },
  ];

  return (
    <Box>
      {/* MUI v6 Grid Fix */}
      <Grid container spacing={2} mb={2.5}>
        {kpis.map((k)=>(
          <Grid size={{ xs: 12, sm: 4 }} key={k.label}>
            <Card>
              <CardContent sx={{ p:"18px 20px !important" }}>
                <Typography sx={{ fontSize:11, color:C.muted, textTransform:"uppercase", letterSpacing:"0.8px", mb:1 }}>{k.label}</Typography>
                <Typography sx={{ fontSize:20, fontWeight:300, fontFamily:"'DM Mono',monospace", color:k.color, mb:0.5 }}>{k.val}</Typography>
                <Typography sx={{ fontSize:11, color:C.muted }}>{k.desc}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <ChartCard title="Month-over-month comparison" sub="Net savings per month" sx={{ mb:2.5 }}>
        <Box sx={{ minHeight:momH }}>
          <ResponsiveContainer width="100%" height={momH}>
            <BarChart data={momData} barCategoryGap="45%" margin={{ top:4, right:8, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill:C.muted, fontSize:11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill:C.muted, fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={(v)=>"₹"+Math.round(v/1000)+"k"} width={38} />
              <Tooltip content={<ChartTip />} cursor={{ fill:"rgba(255,255,255,0.04)" }} />
              {/* Removed buggy radius prop, added isAnimationActive=false */}
              <Bar dataKey="gain" name="Net savings" fill={C.green} maxBarSize={48} stackId="s" isAnimationActive={false} />
              <Bar dataKey="loss" name="Net loss"    fill={C.red}   maxBarSize={48} stackId="s" isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </ChartCard>

      <ChartCard title="Top spending categories" sub="Ranked by total spend">
        <Box display="flex" flexDirection="column" gap={1.8} mt={0.5}>
          {sortedC.map(([cat,val])=>{
            const c=CAT_COLORS[cat]||C.muted2;
            const pct=Math.round((val/maxVal)*100);
            return (
              <Box key={cat}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.7}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width:8, height:8, borderRadius:1, bgcolor:c }} />
                    <Typography sx={{ fontSize:12, color:C.muted2 }}>{cat}</Typography>
                  </Box>
                  <Typography sx={{ fontSize:11, fontFamily:"'DM Mono',monospace", color:c }}>{money(val)}</Typography>
                </Box>
                <LinearProgress variant="determinate" value={pct} sx={{ "& .MuiLinearProgress-bar": { bgcolor:c, borderRadius:4 } }} />
              </Box>
            );
          })}
        </Box>
      </ChartCard>
    </Box>
  );
}

/* ─── Sidebar ────────────────────────────────────────────────────────────── */
const NAV = [
  { id:"dashboard",    label:"Dashboard",    Icon:DashboardIcon },
  { id:"transactions", label:"Transactions", Icon:ReceiptIcon   },
  { id:"insights",     label:"Insights",     Icon:InsightsIcon  },
];

function Sidebar({ view, setView, role, setRole, collapsed }) {
  return (
    <Box sx={{ height:"100%", display:"flex", flexDirection:"column" }}>
      {/* Logo */}
      <Box sx={{ height:58, display:"flex", alignItems:"center",
                 justifyContent:collapsed?"center":"flex-start",
                 px:collapsed?0:2.5, borderBottom:`1px solid ${C.border}` }}>
        <a href="https://zorvyn.org/" target="_blank" rel="noopener noreferrer" style={{ display:"flex" }}>
          <img src={logo} alt="Zorvyn" style={{ height:26, width:"auto", objectFit:"contain" }} />
        </a>
      </Box>

      <List dense sx={{ px:collapsed?0.5:1, pt:1, flex:1 }}>
        {NAV.map(({ id, label, Icon })=>{
          const active = view===id;
          return (
            <ListItemButton key={id} selected={active} onClick={()=>setView(id)}
              sx={{ justifyContent:collapsed?"center":"flex-start", px:collapsed?1.5:1.5 }}>
              <ListItemIcon sx={{ minWidth:collapsed?0:34, color:active?C.green:C.muted, mr:collapsed?0:0 }}>
                <Icon sx={{ fontSize:20 }} />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText primary={label}
                  primaryTypographyProps={{ fontSize:"0.875rem", fontWeight:active?500:400, color:active?C.green:C.muted2 }} />
              )}
            </ListItemButton>
          );
        })}
      </List>

      {!collapsed && (
        <>
          <Divider />
          <Box sx={{ px:2, py:2 }}>
            <Typography sx={{ fontSize:11, color:C.muted, mb:0.8 }}>Role</Typography>
            <FormControl fullWidth size="small">
              <Select value={role} onChange={(e)=>setRole(e.target.value)}>
                <MenuItem value="viewer">Viewer</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </>
      )}
    </Box>
  );
}

/* ─── App ────────────────────────────────────────────────────────────────── */
export default function FinanceDashboard() {
  /*
   * useMediaQuery from MUI requires ThemeProvider to be a parent — but we need
   * breakpoint values here before rendering the provider. Use raw window.innerWidth
   * via useWindowWidth() instead to avoid the circular dependency.
   */
  const w = useWindowWidth();
  const isMobile = w < 600;   // xs — show bottom nav, hide sidebar
  const isTablet = w >= 600 && w < 960; // sm/md — icon-only sidebar, role in header

  const [txs,   setTxs]   = useState(SEED);
  const [role,  setRole]  = useState("viewer");
  const [view,  setView]  = useState("dashboard");
  const [modal, setModal] = useState({ open:false, seed:null });
  const uid = useRef(SEED.length+1);

  const openAdd  = ()  => setModal({ open:true, seed:null });
  const openEdit = (t) => setModal({ open:true, seed:t    });
  const close    = ()  => setModal({ open:false, seed:null });
  const save     = (f) => {
    if (modal.seed) setTxs((p)=>p.map((t)=>t.id===modal.seed.id?{...t,...f}:t));
    else            setTxs((p)=>[...p,{...f,id:uid.current++}]);
    close();
  };
  const del = (id) => setTxs((p)=>p.filter((t)=>t.id!==id));

  const sidebarW   = isMobile ? 0 : isTablet ? SIDEBAR_ICON : SIDEBAR_FULL;
  const collapsed  = isTablet;
  const viewLabel  = NAV.find((n)=>n.id===view)?.label ?? "";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display:"flex", width:"100vw", height:"100vh", overflow:"hidden", bgcolor:C.bg }}>

        {/* Sidebar — hidden on mobile */}
        {!isMobile && (
          <Drawer variant="permanent"
            sx={{ width:sidebarW, flexShrink:0,
                  "& .MuiDrawer-paper": { width:sidebarW, overflow:"hidden", transition:"width 0.2s" } }}>
            <Sidebar view={view} setView={setView} role={role} setRole={setRole} collapsed={collapsed} />
          </Drawer>
        )}

        {/* Main column */}
        <Box sx={{ flex:1, minWidth:0, display:"flex", flexDirection:"column", overflow:"hidden" }}>

          {/* AppBar — fixed height 58px matches sidebar logo row */}
          <AppBar position="static" elevation={0}>
            <Toolbar sx={{ minHeight:"58px !important", px:{ xs:2, sm:2.5 } }}>
              <Box flex={1}>
                <Typography sx={{ fontSize:15, fontWeight:500, color:C.text, lineHeight:1.2 }}>{viewLabel}</Typography>
                <Typography sx={{ fontSize:11, color:C.muted }}>April 2026</Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1.5}>
                {/* Role selector in header ONLY on tablet (icon sidebar) or mobile */}
                {(isTablet || isMobile) && (
                  <FormControl size="small" sx={{ minWidth:95 }}>
                    <Select value={role} onChange={(e)=>setRole(e.target.value)}>
                      <MenuItem value="viewer">Viewer</MenuItem>
                      <MenuItem value="admin">Admin</MenuItem>
                    </Select>
                  </FormControl>
                )}
                <Chip label={role==="admin"?"Admin":"Viewer"}
                  sx={{
                    fontWeight:600, fontSize:"0.7rem",
                    bgcolor:role==="admin"?"rgba(251,191,36,0.14)":"rgba(74,222,128,0.14)",
                    color:role==="admin"?C.yellow:C.green,
                  }} />
              </Box>
            </Toolbar>
          </AppBar>

          {/* Scrollable content area */}
          <Box sx={{ flex:1, overflow:"auto", p:{ xs:1.5, sm:2, md:2.5 },
                     pb:isMobile?"70px":{ xs:1.5, sm:2, md:2.5 } }}>
            {view==="dashboard"    && <DashboardView    transactions={txs} />}
            {view==="transactions" && <TransactionsView transactions={txs} role={role}
                                          onAdd={openAdd} onEdit={openEdit} onDelete={del} />}
            {view==="insights"     && <InsightsView     transactions={txs} />}
          </Box>
        </Box>
      </Box>

      {/* Mobile bottom nav — fixed, sits above safe-area */}
      {isMobile && (
        <BottomNavigation value={view} onChange={(_,v)=>setView(v)}
          sx={{ position:"fixed", bottom:0, left:0, right:0, zIndex:theme.zIndex.appBar }}>
          {NAV.map(({ id, label, Icon })=>(
            <BottomNavigationAction key={id} label={label} value={id} icon={<Icon />} />
          ))}
        </BottomNavigation>
      )}

      <TxModal open={modal.open} onClose={close} onSave={save} seed={modal.seed} />
    </ThemeProvider>
  );
}