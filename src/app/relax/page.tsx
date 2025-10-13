
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Play, Pause, Wind, Droplets, Waves } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const relaxingPhrases = [
  'Respire fundo. Sua pele sente quando você relaxa.',
  'O cuidado começa de dentro para fora.',
  'Paz, calma e leveza — seu corpo agradece.',
  'Permita-se uma pausa. Você merece este momento.',
  'Sinta a tranquilidade preencher cada parte do seu ser.',
  'A beleza da sua pele reflete sua paz interior.',
  'Solte as tensões. Deixe a serenidade fluir.',
];

const sounds = [
  { id: 'nature', name: 'Natureza', icon: Wind, url: 'https://cdn.pixabay.com/download/audio/2022/08/14/audio_33b6323146.mp3' },
  { id: 'rain', name: 'Chuva', icon: Droplets, url: 'https://cdn.pixabay.com/download/audio/2022/10/18/audio_b2d24cce31.mp3' },
  { id: 'water', name: 'Água', icon: Waves, url: 'https://cdn.pixabay.com/download/audio/2022/02/07/audio_a0153a73c3.mp3' },
];

export default function RelaxPage() {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentSound, setCurrentSound] = useState<(typeof sounds)[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % relaxingPhrases.length);
    }, 10000); // Change phrase every 10 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
        if (isPlaying && currentSound) {
            audioRef.current.src = currentSound.url;
            audioRef.current.play().catch(error => console.error("Audio play failed", error));
            audioRef.current.loop = true;
        } else {
            audioRef.current.pause();
        }
    }
  }, [isPlaying, currentSound]);

  const handleSoundSelect = (sound: (typeof sounds)[0]) => {
    if (currentSound?.id === sound.id) {
        setIsPlaying(!isPlaying);
    } else {
        setCurrentSound(sound);
        setIsPlaying(true);
    }
  };

  const handlePlayPause = () => {
    if(currentSound){
      setIsPlaying(!isPlaying);
    } else {
      // if no sound is selected, select and play the first one
      setCurrentSound(sounds[0]);
      setIsPlaying(true);
    }
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-56px)] bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-background p-4 sm:p-6 lg:p-8 transition-colors duration-500">
        <div className="absolute inset-0 bg-background/30 backdrop-blur-sm"></div>
        <Card className="w-full max-w-2xl z-10 bg-background/80 border-2 border-primary/50 shadow-2xl shadow-primary/10">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl sm:text-4xl font-headline text-primary">Modo Relaxar a Pele</CardTitle>
                <CardDescription className="text-base sm:text-lg">Encontre um momento de paz e deixe sua pele respirar.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-12 text-center h-48">
                 <AnimatePresence mode="wait">
                    <motion.p
                        key={currentPhraseIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        className="text-xl sm:text-2xl text-foreground/80 font-headline"
                    >
                        "{relaxingPhrases[currentPhraseIndex]}"
                    </motion.p>
                </AnimatePresence>
            </CardContent>
             <CardContent className="flex flex-col items-center justify-center space-y-6 pt-6 border-t border-primary/20">
                <div className="flex space-x-3 sm:space-x-4">
                    {sounds.map((sound) => {
                        const Icon = sound.icon;
                        return (
                            <Button
                                key={sound.id}
                                variant={currentSound?.id === sound.id ? 'default' : 'outline'}
                                size="lg"
                                className="flex-1"
                                onClick={() => handleSoundSelect(sound)}
                            >
                                <Icon className="mr-2 h-5 w-5" />
                                {sound.name}
                            </Button>
                        );
                    })}
                </div>
                 <Button
                    variant="ghost"
                    size="icon"
                    className="h-16 w-16 rounded-full bg-primary/20 text-primary hover:bg-primary/30"
                    onClick={handlePlayPause}
                    disabled={!currentSound}
                >
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </Button>
            </CardContent>
        </Card>
        <audio ref={audioRef} />
    </div>
  );
}
