"use client";

import Image from "next/image"
import cust from "./assets/cust.png"
import { motion } from "framer-motion"
import ogon from "./assets/ogon.png"
import stol from "./assets/stol.png"
import notebook from "./assets/notebook.png"
import pol from "./assets/pol.avif"
import monalisa from "./assets/monalisa.jpg"
import ramka from "./assets/ramka.png"
import lampo from "./assets/lampo.png"
import { useEffect, useState } from "react";
import burn from "./assets/burn.gif"
import water from "./assets/water.gif"

export default function Home() {

  const [onOff, setOnOff]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(true)
  const [burnBulb, setBurnBulb]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false)
  const [burnPC, setBurnPC]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false)
  const [burnIMG, setBurnIMG]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false)
  const [isBurn, setIsBurn]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false)
  const [waterEX, setWaterEX]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false)

  const handleBurnBulb = () => {
    setBurnBulb(!burnBulb)
  }
  const handleBurnPC = () => {
    setBurnPC(!burnPC)
  }
  const handleBurnIMG = () => {
    setBurnIMG(!burnIMG)
  }
  const handleOnOff = () => {
    setOnOff(!onOff)
  }

  useEffect(() => {
    setIsBurn(burnBulb || burnPC || burnIMG)
  }, [burnBulb, burnPC, burnIMG])

  const handleExtenguisher = () => {
    setWaterEX(true)
    setTimeout(() => {
      setIsBurn(false)
      setBurnBulb(false)
      setBurnPC(false)
      setBurnIMG(false)
    }, 3000)
    setTimeout(() => {
      setWaterEX(false)
    }, 5000)
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className={`w-full h-screen absolute z-100 pointer-events-none ${onOff === false ? "bg-black/50" : ""}`}></div>
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 50 }}
        className="absolute bottom-0 right-0 w-60 h-60"
      >
        <Image src={cust} alt="Кусты"/>
      </motion.div>
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 50, transition: { delay: 0.2 } }}
        className="absolute bottom-0 left-0 w-60 h-60"
      >
        <Image src={cust} alt="Кусты"/>
      </motion.div>
      <div className="mr-8 flex flex-col gap-4">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1 }}
          onClick={handleBurnBulb} 
          className="w-40 h-10 border-2 border-black bg-red-600 rounded-2xl cursor-pointer text-white"
        >
          Сгорела лампа
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1 }}
          onClick={handleBurnPC} 
          className="w-40 h-10 border-2 border-black bg-red-600 rounded-2xl cursor-pointer text-white"
        >
          Сгорел компьютер
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1 }}
          onClick={handleBurnIMG} 
          className="w-40 h-10 border-2 border-black bg-red-600 rounded-2xl cursor-pointer text-white"
        >
          Сгорела картина
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1 }}
          onClick={handleExtenguisher} 
          className="w-40 h-10 border-2 border-black bg-blue-600 rounded-2xl cursor-pointer text-white"
        >
          Потушить
        </motion.button>
      </div>
      <div className="bg-amber-400 w-250 h-130 border-4 border-black rounded-2xl relative">
        <div className={`absolute top-8 left-27 w-2 h-2 rounded-full bg-red-500 z-1003 animate-pulse [animation-duration:0.2s] ${isBurn === false ? "hidden" : "flex"}`}></div>
        <div className={`absolute top-8 right-27 w-2 h-2 rounded-full bg-red-500 z-1003 animate-pulse [animation-duration:0.2s] ${isBurn === false ? "hidden" : "flex"}`}></div>
        <Image src={ogon} alt="Огонь" className="absolute -top-2 left-20 w-15 h-15"/>
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-5 left-0 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-35 left-0 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-15 left-0 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />

        <Image src={ogon} alt="Огонь" className="absolute -top-2 right-20 w-15 h-15"/>
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-5 right-5 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-35 right-5 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />
        <Image src={water} alt="Вода" className={`absolute rotate-180 top-15 right-5 w-50 h-50 z-1 ${waterEX === false ? "hidden" : "flex"}`} />

        <Image src={stol} alt="Стол" className="absolute bottom-0 right-0 w-70 h-70 z-1"/>
        <Image src={notebook} alt="Ноутбук" className="absolute bottom-46 right-25 w-20 h-18 z-2"/>
        <Image src={pol} alt="Пол" className="absolute bottom-0 left-0 w-400 h-30 z-0"/>
        <Image src={monalisa} alt="Монализа" className="absolute bottom-40 border-2 border-black left-50 w-30 h-50 z-0"/>
        <Image src={ramka} alt="Рамка" className="absolute bottom-36 left-43 w-45 h-60 z-0"/>
        <Image src={lampo} alt="Лампа" className="absolute top-10 left-120 rotate-180 w-15 h-15 z-3"/>
        <div className="absolute bottom-0 left-0 w-full">
        <motion.div
          animate={{ y: isBurn ? -70 : 0, opacity: isBurn ? 0.8 : 0 }}
          transition={{ duration: 1 }}
          className="w-full h-40 bg-stone-800 blur-3xl"
        />
        <motion.div
          animate={{ y: isBurn ? -100 : 0, opacity: isBurn ? 0.6 : 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="w-full h-30 bg-stone-700 blur-2xl"
        />
        <motion.div
          animate={{ y: isBurn ? -130 : 0, opacity: isBurn ? 0.4 : 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full h-20 bg-stone-600 blur-xl"
        />
        </div>
        <motion.div
          animate={{
            scale: burnBulb ? 1 : 0.7,
          }}
          transition={{
            duration: 0.1,
            ease: "easeOut",
          }}
        >
          <Image src={burn} alt="Лампа" className={`absolute top-12 left-118 rotate-180 w-20 h-20 z-3 ${burnBulb === true ? "opacity-100" : "opacity-0"}`} onClick={handleBurnBulb}/>
        </motion.div>
        <motion.div
          animate={{
            scale: burnPC ? 1 : 0.7,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          <Image src={burn} alt="Лампа" className={`absolute bottom-45 right-20 w-30 h-30 z-20 ${burnPC === true ? "opacity-100" : "opacity-0"}`} onClick={handleBurnPC}/>
        </motion.div>
        <motion.div
          animate={{
            scale: burnIMG ? 1 : 0.7,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          <Image src={burn} alt="Лампа" className={`absolute bottom-45 left-40 w-50 h-50 z-20 ${burnIMG === true ? "opacity-100" : "opacity-0"}`} onClick={handleBurnIMG}/>
        </motion.div>
        <div className={`absolute top-10 left-115 w-25 h-25 rounded-full blur-2xl z-102 ${onOff === true ? "bg-yellow-400" : ""}`}></div>
        <div className="absolute top-0 left-127 w-1 h-11 bg-black"></div>
        <video
          src="/minecraftvideo.mp4"
          autoPlay
          loop
          muted
          className="absolute bottom-47 right-[109px] w-15 h-20 z-3"
        />
        <button 
          onClick={handleOnOff} 
          className="flex justify-center items-center absolute bottom-60 rounded-sm right-130 w-8 h-8 border-2 border-stone-700 bg-white cursor-pointer"
        >
          <div className={`w-2 h-[2px] rounded-full shadow mt-3 z-101 ${onOff === true ? "bg-black/80" : "bg-red-600 shadow-red-600"}`}></div>
        </button>
      </div>
    </div>
  );
}
