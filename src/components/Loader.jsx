export default function Loader() {
  return (
    <div className="fixed inset-0 bg-dark flex items-center justify-center z-[100]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center">
          <span className="text-white font-bold text-2xl">S</span>
        </div>
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-white/50 text-sm font-medium">Loading Savoria...</p>
      </div>
    </div>
  );
}
