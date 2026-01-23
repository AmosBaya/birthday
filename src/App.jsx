import { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './components/ui/card';
import {Input} from './components/ui/input';
import { Button } from './components/ui/button';
import { Textarea } from './components/ui/textarea';
import { Gift, Sparkles, Send, Menu, X, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import axios from 'axios';
import './App.css'

function App() {
const [name, setName] = useState("");
  const [wishes, setWishes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !wishes) return alert("Please fill in all fields.");

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3000/api/wishes//createWish", {
        name,
        wishes,
      });

      alert("Wish submitted successfully! 🎉");

      // Clear fields after success
      setName("");
      setWishes("");
    } catch (error) {
      console.error(error);
      alert("Error submitting wish.");
    } finally {
      setLoading(false);
    }
  };

const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className='min-h-screen bg-gradient-to-b from-purple-900 via-black to-purple-950 text-white'>
      <nav className='flex items-center justify-between px-6 py-4 bg-black/20 backdrop-blur-lg sticky top-0 z-50'>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles /> Amos Birthday
        </h1>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-lg">
          <a href="#wishes" className="hover:text-purple-300">Send Wishes</a>
          <a href="#gift" className="hover:text-purple-300">Send Gift</a>
        </div>

          {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="flex flex-col px-6 py-4 bg-black/40 backdrop-blur-lg md:hidden text-lg gap-4">
            <a href="#wishes" className="hover:text-purple-300">Send Wishes</a>
            <a href="#gift" className="hover:text-purple-300">Send Gift</a>
          </div>
        )}
      </nav>
        
      {/* Hero Section */}
      <section className="text-center pt-20 pb-32 px-6">
        <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-bold"
        >
        🎉 Amos is Turning <span className="text-purple-300">20</span> 🎉
        </motion.h2>
        <div id="imagy" className="flex justify-center mt-10">
          <img src="imgs/what.jpg" alt="Amos Image"/>
        </div>
        <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-xl mt-4 opacity-80"
        >
        Leave a wish. Send love. Share joy.
        </motion.p>

        <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex justify-center gap-4 mt-10"
        >
        <Button className="px-6 py-3 text-lg" asChild>
          <a href="#wishes" className="flex items-center gap-2"><Sparkles /> Leave a Wish</a>
        </Button>


          <Button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-lg" asChild>
            <a href="#gift" className="flex items-center gap-2"><Gift /> Send Gift</a>
          </Button>
        </motion.div>
      </section>
          {/* Wishes Section */}
      <section id="wishes" className="px-6 py-20 bg-black/30 backdrop-blur-xl">
        <h3 className="text-4xl font-bold mb-10 text-center flex items-center justify-center gap-2">
          <Users /> Birthday Wishes
        </h3>

          {/* Wish Form */}
        <Card className="mt-16 max-w-xl mx-auto bg-white/10 text-white border-white/10">
          <CardHeader>
            <CardTitle>Leave Your Wish</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
          placeholder="Your Name"
          className="bg-black/40 border-white/20 text-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
           <Textarea
          placeholder="Your Message"
          className="bg-black/40 border-white/20 text-white"
          rows={4}
          value={wishes}
          onChange={(e) => setWishes(e.target.value)}
        />
            <Button
          className="w-full flex gap-2"
          onClick={handleSubmit}
          disabled={loading}
        >
          <Send /> {loading ? "Submitting..." : "Submit Wish"}
        </Button>
          </CardContent>
        </Card>    
      </section>
      <footer className='bg-black'> 
          <p>Copyright @ Amos Baya 2026</p>
      </footer>
    </div>
  )
}

export default App
