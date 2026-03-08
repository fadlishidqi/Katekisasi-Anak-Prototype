"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { Playfair_Display, Lora } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"] });

const katekisasiData = [
  {
    id: 1,
    bab: "Bab I Syema",
    unit: "Unit 1",
    pertanyaan: "Apa inti iman kita yang paling dasar?",
    jawaban: "Ibrani 11:1 (TB) menyatakan, “Iman adalah dasar dari segala sesuatu yang kita harapkan dan bukti dari segala sesuatu yang tidak kita lihat.” Ayat ini menegaskan bahwa iman adalah keyakinan yang teguh kepada Allah dan janji-janji-Nya. Iman memberi dasar bagi pengharapan dan membuat kita tetap teguh sekalipun apa yang dijanjikan itu belum kita lihat atau alami sepenuhnya. Oleh karena itu, inti iman kita yang paling dasar adalah pengakuan bahwa Tuhan Allah itu Esa dan hanya Dia yang layak menjadi sandaran kita.",
    ayatKunci: "“Dengarlah, hai Israel: TUHAN itu Allah kita, TUHAN itu esa!” (Ulangan 6:4 TB)",
    contoh: "Dalam kehidupan sehari-hari, banyak hal bisa dengan mudah menjadi “tuan” atas hati kita: gawai (gadget) yang terus menyita perhatian, keinginan memiliki uang lebih banyak, rasa nyaman yang ingin selalu dipertahankan, bahkan ego dan keinginan diri sendiri. Syema mengingatkan kita bahwa semuanya itu hanyalah alat, bukan tujuan.",
    pertanyaanAnak: "Apa yang paling sering mengambil perhatianmu setiap hari? Apakah itu membuatmu semakin dekat kepada Tuhan atau justru menjauh?",
    doa: "Tuhan, Engkau Allah yang esa. Tolong kami untuk sungguh-sungguh mendengar Engkau. Ajari kami menempatkan Engkau sebagai sandaran hidup kami, di atas segala hal. Amin.",
  },
  {
    id: 2,
    bab: "Bab I Syema",
    unit: "Unit 2",
    pertanyaan: "Apa artinya sungguh-sungguh mendengar Firman Tuhan?",
    jawaban: "Mendengar berarti memberi perhatian dengan sungguh-sungguh, membuka hati untuk menerima, dan bersedia menaati apa yang didengar. Mendengar Firman juga berarti bersedia diajar, dibimbing, dan dilatih secara teratur. Anak-anak perlu diajar berulang-ulang, bukan hanya supaya hafal, tetapi supaya mampu memahami dan mempraktikkannya. Tanggung jawab ini juga ada pada setiap orangtua untuk memastikan keluarganya menghidupi Firman Tuhan.",
    ayatKunci: "Tetapi Ia berkata: “Yang berbahagia ialah mereka yang mendengarkan firman Allah dan yang memeliharanya.” (Lukas 11:28 TB)",
    contoh: "Seorang anak bisa saja berkata, “Aku sudah dengar,” ketika orangtuanya memberi nasihat. Namun, jika ia tetap mengabaikannya, itu berarti ia baru mendengar dengan telinga, belum dengan hati. Mendengar selalu tampak dalam perubahan sikap dan tindakan. Ketika nasihat itu diingat, dipertimbangkan, lalu dilakukan, barulah ia sungguh-sungguh mendengar.",
    pertanyaanAnak: "Menurutmu, apa perbedaan antara “tahu” dan “taat”? Mengapa taat lebih sulit daripada sekadar tahu?",
    doa: "Tuhan, jangan biarkan kami sekadar tahu Firman-Mu. Lembutkan hati kami agar kami sungguh mendengar dan menaati-Mu. Amin.",
  },
  {
    id: 3,
    bab: "Bab I Syema",
    unit: "Unit 3",
    pertanyaan: "Mengapa Tuhan harus menjadi satu-satunya sandaran hidup kita?",
    jawaban: "Karena Tuhan adalah Pencipta dan Penebus kita. Tidak ada yang lain yang dapat menjadi dasar yang kokoh bagi hidup manusia. Dalam Katekismus Martin Luther dijelaskan bahwa “memiliki Allah” berarti menaruh kepercayaan sepenuhnya kepada-Nya. Apa pun yang menjadi tempat kita mencari perlindungan dan rasa aman, itulah sebenarnya “allah” kita. Jika hati kita menjadikan uang, kenyamanan, atau kepintaran sebagai sandaran, kita sedang mengganti Tuhan dengan sesuatu yang tidak dapat menyelamatkan.",
    ayatKunci: "“Akulah TUHAN dan tidak ada yang lain; kecuali Aku tidak ada Allah. Aku telah mempersenjatai engkau, sekalipun engkau tidak mengenal Aku.” (Yesaya 45:5 TB)",
    contoh: "Jika kenyamanan menjadi sandaran, kita akan terus takut menghadapi kesulitan. Jika uang menjadi sandaran, kita akan selalu cemas akan kekurangan. Jika kepintaran menjadi sandaran, kita akan hancur ketika gagal. Tetapi ketika Tuhan menjadi sandaran, kita belajar percaya bahwa dalam berhasil atau gagal, sehat atau sakit, Dia tetap sumber pertolongan kita.",
    pertanyaanAnak: "Ketika kamu takut, sedih, atau cemas, kepada siapa kamu pertama-tama mencari pertolongan? Apa yang paling membuatmu merasa aman?",
    doa: "Tuhan, Engkaulah satu-satunya Allah yang hidup. Ajari kami untuk bersandar dan percaya hanya kepada-Mu. Jauhkan hati kami dari berhala-berhala tersembunyi. Jadilah satu-satunya sandaran hidup kami. Amin.",
  }
];

const cardVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 150 : -150,
    opacity: 0,
    scale: 0.9,
  }),
  center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 150 : -150,
    opacity: 0,
    scale: 0.9,
  })
};

// Kelas CSS Drop Cap dioptimalkan untuk mobile (hanya dipakai di Jawaban)
const dropCapClass = "first-letter:text-[2.75rem] first-letter:font-black first-letter:text-[#C0A98E] first-letter:float-left first-letter:mr-2.5 first-letter:leading-[0.8] first-letter:-mt-1";

export default function Home() {
  const TIMER_DURATION = 300; 

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const currentItem = katekisasiData[currentIndex];

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setIsUnlocked(true);
      setIsFlipped(true); 
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const resetCardState = () => {
    setTimeLeft(TIMER_DURATION);
    setIsTimerRunning(false);
    setIsUnlocked(false);
    setIsFlipped(false);
  };

  const handleNext = () => {
    if (currentIndex < katekisasiData.length - 1) {
      setDirection(1);
      resetCardState();
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      resetCardState();
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeOffset = info.offset.x;
    const swipeVelocity = info.velocity.x;

    if (swipeOffset < -50 || swipeVelocity < -400) {
      handleNext();
    } else if (swipeOffset > 50 || swipeVelocity > 400) {
      handlePrev();
    }
  };

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!isTimerRunning && !isUnlocked) {
      setIsTimerRunning(true);
    } else if (isTimerRunning) {
      setIsTimerRunning(false);
      setTimeLeft(0);
      setIsUnlocked(true);
      setIsFlipped(true);
    } else if (isUnlocked) {
      setIsFlipped(true);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(15px)" }}
            transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A1511] text-[#F4F0EA] px-4 text-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className={`text-3xl md:text-5xl font-bold tracking-wide mb-2 leading-tight ${playfair.className}`}>
                Katekisasi Anak
              </h1>
              <h2 className={`text-lg md:text-2xl italic tracking-widest mb-10 text-[#C0A98E] ${lora.className}`}>
                di Tengah Keluarga
              </h2>
            </motion.div>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "150px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="h-[1px] bg-[#C0A98E]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-[100dvh] bg-[#EBE5D9] text-[#2D241E] flex flex-col items-center justify-center relative overflow-hidden px-4 py-6 select-none touch-pan-y">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(16px)", scale: 1.05 }}
          animate={{ 
            opacity: showSplash ? 0 : 1, 
            filter: showSplash ? "blur(16px)" : "blur(0px)",
            scale: showSplash ? 1.05 : 1
          }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: showSplash ? 0 : 0.2 }}
          className="w-full flex flex-col items-center z-10"
        >
          <header className="w-full text-center mb-6 mt-2">
            <h1 className={`text-2xl md:text-3xl font-bold text-[#1A1511] ${playfair.className}`}>Katekisasi Anak</h1>
            <p className={`text-[10px] md:text-xs font-bold text-[#8B6F4E] uppercase tracking-widest mt-1 ${lora.className}`}>di Tengah Keluarga • HKBP 2026</p>
          </header>

          <div className="relative w-full max-w-[380px] h-[65vh] max-h-[580px] perspective-[1500px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeInOut" }}
                drag={!isFlipped ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.8}
                onDragEnd={handleDragEnd}
                className={`w-full h-full relative ${!isFlipped ? "cursor-grab active:cursor-grabbing" : ""}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                
                <motion.div
                  className="w-full h-full relative"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 70, damping: 15 }}
                >
                  {/* ================= SISI DEPAN (PERTANYAAN) ================= */}
                  <div 
                    className={`absolute inset-0 bg-[#FCFBF8] rounded-2xl shadow-xl border-2 border-[#D5C7B3] p-5 flex flex-col ${lora.className}`}
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  >
                    <div className="border border-[#D5C7B3] rounded-xl p-5 h-full flex flex-col relative overflow-hidden">
                      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#C0A98E]"></div>
                      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#C0A98E]"></div>
                      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#C0A98E]"></div>
                      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#C0A98E]"></div>
                      
                      <div className="text-center mb-6 mt-2 shrink-0">
                        <span className="text-[10px] font-bold text-[#8B6F4E] uppercase tracking-[0.2em]">
                          {currentItem.bab} • {currentItem.unit}
                        </span>
                      </div>

                      <div className="flex-grow flex items-center justify-center text-center">
                        <h2 className={`text-2xl font-bold text-[#2D241E] leading-snug ${playfair.className}`}>
                          {currentItem.pertanyaan}
                        </h2>
                      </div>

                      <div className="text-center mb-4 text-[#C0A98E] opacity-80 flex justify-center items-center gap-3 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
                        <span className="text-[9px] font-bold uppercase tracking-widest">Usap untuk ganti</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                      </div>

                      <button
                        onClick={handleActionClick}
                        className={`w-full py-4 shrink-0 text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-lg border-2 relative overflow-hidden active:scale-95 ${
                          isTimerRunning 
                          ? "bg-[#F4F0EA] text-[#8B6F4E] border-[#8B6F4E] hover:bg-[#E5DFD3]" 
                          : "bg-[#2D241E] text-[#F4F0EA] border-[#2D241E]"
                        } ${isFlipped ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                      >
                        {isTimerRunning && (
                          <motion.div
                            initial={{ width: "100%" }}
                            animate={{ width: "0%" }}
                            transition={{ duration: TIMER_DURATION, ease: "linear" }}
                            className="absolute bottom-0 left-0 h-1 bg-[#C0A98E]"
                          />
                        )}
                        <span className="relative z-10">
                          {!isTimerRunning && !isUnlocked && "Mulai Diskusi (5 Menit)"}
                          {isTimerRunning && `${formatTime(timeLeft)} — Lewati ⏭`}
                          {isUnlocked && "Buka Jawaban"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* ================= SISI BELAKANG (JAWABAN) ================= */}
                  <div 
                    className={`absolute inset-0 bg-[#2D241E] text-[#F4F0EA] rounded-2xl shadow-2xl border-2 border-[#8B6F4E] p-4 md:p-5 flex flex-col ${lora.className}`}
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <div className="text-center border-b border-[#4A4238] pb-3 shrink-0 mb-4">
                      <h3 className="text-[10px] font-bold text-[#C0A98E] uppercase tracking-[0.3em]">Buku Pegangan</h3>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-6 pr-2 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
                      
                      {/* Hanya bagian Jawaban yang pakai Drop Cap */}
                      <div>
                        <span className="text-[9px] font-bold text-[#C0A98E] uppercase tracking-widest block mb-2">Jawaban</span>
                        <p className={`text-sm md:text-[15px] leading-relaxed text-justify ${dropCapClass}`}>
                          {currentItem.jawaban}
                        </p>
                      </div>
                      
                      <div className="bg-[#1A1511] p-3 md:p-4 rounded-lg border border-[#3A332C]">
                        <span className="text-[9px] font-bold text-[#8B6F4E] uppercase tracking-widest block mb-1">Ayat Kunci</span>
                        <p className="italic text-[#C0A98E] text-xs md:text-sm leading-relaxed">"{currentItem.ayatKunci}"</p>
                      </div>

                      {/* Contoh Tanpa Drop Cap */}
                      <div>
                        <span className="text-[9px] font-bold text-[#C0A98E] uppercase tracking-widest block mb-2">Contoh Sehari-hari</span>
                        <p className="text-sm md:text-[15px] leading-relaxed text-justify">
                          {currentItem.contoh}
                        </p>
                      </div>

                      {/* Refleksi Tanpa Drop Cap */}
                      <div className="pt-2">
                        <span className="text-[9px] font-bold text-[#C0A98E] uppercase tracking-widest block mb-2">Tanya Anak</span>
                        <p className="font-medium text-sm md:text-[15px] text-white leading-relaxed">
                          {currentItem.pertanyaanAnak}
                        </p>
                      </div>

                      {/* Doa Tanpa Drop Cap */}
                      <div className="pt-4 border-t border-dashed border-[#4A4238]">
                        <span className="text-[9px] font-bold text-[#C0A98E] uppercase tracking-widest block mb-2">Doa Penutup</span>
                        <p className="italic text-xs md:text-sm text-neutral-300 leading-relaxed">
                          {currentItem.doa}
                        </p>
                      </div>

                    </div>

                    <div className="shrink-0 pt-4 mt-2 border-t border-[#4A4238]">
                      <button
                        onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
                        className="w-full py-3 bg-[#C0A98E] text-[#1A1511] font-bold text-[10px] tracking-widest uppercase rounded-lg active:scale-95 transition-transform"
                      >
                        Tutup Jawaban
                      </button>
                    </div>
                  </div>

                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* INDIKATOR KARTU */}
          <div className="mt-8 flex items-center justify-between w-full max-w-[380px] px-2">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all ${currentIndex === 0 ? "border-[#D5C7B3] text-[#D5C7B3] opacity-30 cursor-not-allowed" : "border-[#8B6F4E] text-[#8B6F4E] active:bg-[#8B6F4E] active:text-[#F4F0EA]"}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>

            <span className={`text-[10px] font-bold text-[#8B6F4E] tracking-widest bg-[#F4F0EA] px-4 py-2 rounded-full border border-[#D5C7B3] shadow-sm ${lora.className}`}>
              KARTU {currentIndex + 1} DARI {katekisasiData.length}
            </span>

            <button 
              onClick={handleNext}
              disabled={currentIndex === katekisasiData.length - 1}
              className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all ${currentIndex === katekisasiData.length - 1 ? "border-[#D5C7B3] text-[#D5C7B3] opacity-30 cursor-not-allowed" : "border-[#8B6F4E] text-[#8B6F4E] active:bg-[#8B6F4E] active:text-[#F4F0EA]"}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </motion.div>

      </main>
    </>
  );
}