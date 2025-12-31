"use client";
import React, { useState } from 'react';
import { questions, results } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, RefreshCcw, Heart } from 'lucide-react';

export default function ScentTest() {
  const [step, setStep] = useState(0); 
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, P: 0, J: 0 });

  const handleAnswer = (type: string) => {
    setScores({ ...scores, [type]: scores[type as keyof typeof scores] + 1 });
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setStep(2);
    }
  };

  const getResult = () => {
    const mbti = 
      (scores.E >= scores.I ? "E" : "I") + 
      (scores.S >= scores.N ? "S" : "N") + 
      (scores.T >= scores.F ? "T" : "F") + 
      (scores.J >= scores.P ? "J" : "P");
    
    // 결과 배열에서 일치하는 MBTI를 찾고, 없으면 첫 번째 결과 반환
    return results.find(r => r.id === mbti) || results[0];
  };

  const shareResult = () => {
    if (navigator.share) {
      navigator.share({
        title: '나의 첫인상 향기 테스트',
        text: `내 첫인상은 '${getResult().name}'! 당신의 향기는 무엇인가요?`,
        url: window.location.href,
      });
    } else {
      alert("공유하기를 지원하지 않는 브라우저입니다. 주소를 복사해주세요!");
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF5F5] flex flex-col items-center justify-center p-4 font-sans text-[#4A4A4A]">
      <AnimatePresence mode="wait">
        {/* 시작 화면 */}
        {step === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center bg-white p-10 rounded-[40px] shadow-2xl max-w-md w-full border-b-8 border-pink-200">
            <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-pink-500 w-10 h-10 fill-current" />
            </div>
            <h1 className="text-3xl font-black mb-4 text-[#FF6B6B] leading-tight">나의 첫인상<br/>향기 테스트</h1>
            <p className="mb-10 text-slate-500 font-medium">사람들이 처음 본 나에게선<br/>어떤 향기가 날까요?</p>
            <button onClick={() => setStep(1)} className="w-full py-5 bg-[#FF6B6B] text-white rounded-2xl font-bold text-xl hover:bg-[#FF5252] shadow-lg shadow-pink-200 transition-all active:scale-95">시작하기</button>
          </motion.div>
        )}

        {/* 질문 화면 */}
        {step === 1 && (
          <motion.div key={currentIdx} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} className="bg-white p-8 rounded-[35px] shadow-2xl max-w-md w-full min-h-[450px] flex flex-col justify-center">
            <div className="mb-8">
              <div className="flex justify-between items-end mb-2">
                <span className="text-pink-500 font-black text-2xl">Q{currentIdx + 1}</span>
                <span className="text-slate-300 font-bold">{currentIdx + 1} / {questions.length}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-pink-400 h-full transition-all duration-300" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-10 text-[#333] break-keep">{questions[currentIdx].question}</h2>
            <div className="space-y-4">
              <button onClick={() => handleAnswer(questions[currentIdx].a.type)} className="w-full p-5 border-2 border-slate-50 rounded-2xl bg-slate-50 hover:border-pink-200 hover:bg-pink-50 transition-all text-left font-semibold text-slate-700 active:scale-95">{questions[currentIdx].a.text}</button>
              <button onClick={() => handleAnswer(questions[currentIdx].b.type)} className="w-full p-5 border-2 border-slate-50 rounded-2xl bg-slate-50 hover:border-pink-200 hover:bg-pink-50 transition-all text-left font-semibold text-slate-700 active:scale-95">{questions[currentIdx].b.text}</button>
            </div>
          </motion.div>
        )}

        {/* 결과 화면 */}
        {step === 2 && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-white p-10 rounded-[40px] shadow-2xl max-w-md w-full border-t-[12px] border-[#FF6B6B]">
            <p className="text-[#FF6B6B] font-bold text-lg mb-2">당신에게 느껴지는 첫인상은...</p>
            <h1 className="text-4xl font-black mb-6 text-[#333]">{getResult().name}</h1>
            
            {/* --- 이미지 영역 시작 --- */}
            <div className="relative w-full h-64 mb-6 rounded-3xl overflow-hidden shadow-inner bg-slate-50 border-4 border-pink-50">
              <img 
                src={getResult().image} 
                alt={getResult().name} 
                className="w-full h-full object-cover"
              />
            </div>
            {/* --- 이미지 영역 끝 --- */}

            <div className="bg-[#FFF9F9] p-6 rounded-3xl mb-8">
              <p className="text-slate-600 leading-relaxed font-medium break-keep">{getResult().desc}</p>
            </div>

            <div className="flex items-center justify-center gap-2 mb-10 bg-pink-50 py-3 px-6 rounded-full w-fit mx-auto">
              <span className="text-pink-400 font-bold">환상의 짝꿍 :</span>
              <span className="text-pink-600 font-extrabold">{getResult().match}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={shareResult} className="flex items-center justify-center gap-2 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition active:scale-95">
                <Share2 size={20} /> 공유하기
              </button>
              <button onClick={() => window.location.reload()} className="flex items-center justify-center gap-2 py-4 bg-[#FF6B6B] text-white rounded-2xl font-bold hover:bg-[#FF5252] transition shadow-lg shadow-pink-100 active:scale-95">
                <RefreshCcw size={20} /> 다시하기
              </button>
            </div>
            
            {/* 수익형 광고 영역 */}
            <div className="mt-8 pt-8 border-t border-dashed border-slate-200">
              <div className="bg-slate-50 h-24 rounded-xl flex items-center justify-center text-slate-300 text-xs italic">
                Ad Space (배포 후 애드센스 적용)
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}