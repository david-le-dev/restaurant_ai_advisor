export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-teal-600" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{text}</p>
        <p className="text-sm text-slate-500">This usually takes just a moment.</p>
      </div>
    </div>
  );
}
