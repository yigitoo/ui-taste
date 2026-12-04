import { Sparkles, Rocket } from "lucide-react"
import { motion } from "motion/react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-32 text-center">
      <span className="rounded-full bg-white/10 backdrop-blur-xl px-3 py-1">✨ New: AI-powered workflows</span>
      <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 text-6xl">
        Unlock Seamless Collaboration
      </h1>
      <h2>🚀 Get Started For Free Today</h2>
      <p className="text-gray-400">Supercharge your workflow and elevate your team to the next level!</p>
      <Sparkles className="size-4" />
      <motion.div whileInView={{ opacity: 1 }} className="rounded-3xl shadow-2xl backdrop-blur-md bg-white/10 shadow-[0_0_40px_rgba(139,92,246,0.5)]">
        <p>Lorem ipsum dolor sit amet.</p>
      </motion.div>
      <motion.div whileInView={{ opacity: 1 }} className="rounded-3xl shadow-2xl hover:scale-105" />
      <motion.div whileInView={{ opacity: 1 }} className="rounded-3xl shadow-2xl hover:scale-105 backdrop-blur-lg" />
      <motion.div whileInView={{ opacity: 1 }} className="rounded-3xl shadow-2xl hover:scale-105" />
      <motion.div className="rounded-2xl hover:scale-110 border-sky-400 text-pink-500" />
      <div className="rounded-2xl" /><div className="rounded-2xl" /><div className="rounded-3xl" /><div className="rounded-2xl" />
      <button>Get started</button>
      <button>Learn more</button>
      <a>Get started</a>
    </section>
  )
}
