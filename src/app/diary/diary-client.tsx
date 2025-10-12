'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface DiaryEntry {
    id: number;
    date: string;
    notes: string;
    photo?: string; // We'll store this as a base64 string
}

export function DiaryClient() {
    const [entries, setEntries] = useState<DiaryEntry[]>([]);
    const [notes, setNotes] = useState('');
    const [photo, setPhoto] = useState<string | undefined>(undefined);
    const [storageKey, setStorageKey] = useState<string | null>(null);

    useEffect(() => {
        try {
            const username = sessionStorage.getItem('username');
            if (username) {
                const key = `${username}-skinDiaryEntries`;
                setStorageKey(key);
                const savedEntries = localStorage.getItem(key);
                if (savedEntries) {
                    setEntries(JSON.parse(savedEntries));
                }
            }
        } catch (error) {
            console.error("Could not load diary entries from localStorage", error);
        }
    }, []);

    const saveEntries = (newEntries: DiaryEntry[]) => {
        if (!storageKey) return;
        try {
            localStorage.setItem(storageKey, JSON.stringify(newEntries));
            setEntries(newEntries);
        } catch (error) {
            console.error("Could not save diary entries to localStorage", error);
        }
    };

    const handleAddEntry = () => {
        if (!notes.trim()) return;
        const newEntry: DiaryEntry = {
            id: Date.now(),
            date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }),
            notes,
            photo,
        };
        const updatedEntries = [newEntry, ...entries];
        saveEntries(updatedEntries);
        setNotes('');
        setPhoto(undefined);
    };

    const handleDeleteEntry = (id: number) => {
        const updatedEntries = entries.filter(entry => entry.id !== id);
        saveEntries(updatedEntries);
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setPhoto(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Nova Entrada no Diário</CardTitle>
                        <CardDescription>Anote suas observações e adicione uma foto para acompanhar o progresso.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            placeholder="Como sua pele está hoje? O que você comeu? Como se sentiu?"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={6}
                        />
                        <div className="space-y-2">
                             <label htmlFor="photo-upload" className="flex items-center gap-2 text-sm font-medium cursor-pointer hover:text-primary">
                                <ImageIcon className="h-4 w-4" />
                                <span>{photo ? "Alterar Foto" : "Adicionar Foto"}</span>
                             </label>
                            <Input id="photo-upload" type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                            {photo && (
                                <div className="relative h-32 w-full rounded-md overflow-hidden">
                                    <Image src={photo} alt="Prévia da pele" fill className="object-cover" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleAddEntry} className="w-full">
                            <Plus className="mr-2 h-4 w-4" /> Adicionar Entrada
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            <div className="lg:col-span-2">
                <h2 className="text-3xl mb-6">Histórico do Diário</h2>
                <div className="space-y-6">
                    {entries.length > 0 ? (
                        entries.map(entry => (
                            <Card key={entry.id} className="flex flex-col sm:flex-row overflow-hidden">
                                {entry.photo && (
                                    <div className="relative h-48 sm:h-auto sm:w-48 flex-shrink-0">
                                        <Image src={entry.photo} alt={`Pele em ${entry.date}`} fill className="object-cover" />
                                    </div>
                                )}
                                <div className="flex flex-col flex-grow">
                                    <CardHeader className="flex-row justify-between items-start">
                                        <div>
                                            <CardTitle>{entry.date}</CardTitle>
                                        </div>
                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteEntry(entry.id)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-foreground/80 whitespace-pre-wrap">{entry.notes}</p>
                                    </CardContent>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <Card className="text-center p-8">
                            <CardDescription>Nenhuma entrada no diário ainda. Adicione uma para começar!</CardDescription>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
