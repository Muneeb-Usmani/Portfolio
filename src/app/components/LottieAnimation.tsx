"use client"
import Lottie from "lottie-react"
import animationData from "../animations/HeroAnime.json"

export default function LottieAnimation() {
  return (
    <div className="hidden md:flex justify-center">
      <Lottie
        animationData={animationData}
        loop
        className="w-[500px] h-[350px] xl:w-[600px] xl:h-[400px]"
      />
    </div>
  )
}
