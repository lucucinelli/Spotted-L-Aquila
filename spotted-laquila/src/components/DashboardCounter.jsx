function DashboardCounter({ title, count }) {

  return (
    <>
        <div  className="rounded-2xl border border-white/75 bg-white/35 px-4 py-3 text-center shadow-sm backdrop-blur-2xl">
            <p className="text-2xl font-bold text-slate-900">{count}</p>
            <p className="mt-0.5 text-xs font-medium text-slate-600">{title}</p>
        </div>
    </>
  )    
}

export default DashboardCounter