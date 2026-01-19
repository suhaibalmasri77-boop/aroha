export default function Home() {
  const whatsappNumber = "00962798999078";
  const message = encodeURIComponent(
    "Aroha – Wholesale Oil Perfumes\n\nأرغب بالطلب."
  );

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      {/* العنوان */}
      <h1 className="text-6xl font-bold text-yellow-500 mb-3 tracking-wide">
        Aroha
      </h1>

      <p className="text-gray-400 mb-12 text-lg">
        Wholesale Oil Perfumes
      </p>

      {/* محتوى فارغ لإحساس المساحة */}
      <div className="h-24"></div>

      {/* زر واتساب ثابت */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${message}`}
        target="_blank"
        className="
          fixed bottom-5
          bg-yellow-600 text-black
          px-10 py-5
          rounded-full
          text-lg font-semibold
          shadow-2xl
          animate-pulse
        "
      >
        طلب عبر واتساب
      </a>
    </main>
  );
}