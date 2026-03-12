import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import api from '../lib/api';

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async () => {
        setLoading(true);
        try {
            const res = await api.post('/auth/register', { email, password, firstName: name });
            localStorage.setItem('token', res.data.token);
            navigate('/daily');
        } catch (err) {
            console.error(err);
            alert('Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        // Step 0: Intro
        <div className="flex flex-col items-center space-y-8 text-center">
            <h1 className="text-4xl font-light tracking-tight text-white/90">
                Welcome to <span className="font-semibold text-white">Mirror</span>.
            </h1>
            <p className="max-w-md text-lg text-mirror-500 font-light">
                This isn't social media. This isn't dating.<br />
                This is a <span className="text-mirror-100">trust network</span>.
            </p>
            <Button size="lg" onClick={() => setStep(1)} className="animate-pulse">
                Begin The Awakening
            </Button>
        </div>,

        // Step 1: Name
        <div className="w-full max-w-sm space-y-6 text-center">
            <h2 className="text-2xl font-light">What do you call yourself?</h2>
            <Input
                placeholder="First Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-center text-lg h-12 bg-mirror-800/50 border-mirror-600"
            />
            <Button onClick={() => setStep(2)} disabled={!name}>Continue</Button>
        </div>,

        // Step 2: Email & Password
        <div className="w-full max-w-sm space-y-6 text-center">
            <h2 className="text-2xl font-light">Secure your identity.</h2>
            <div className="space-y-4">
                <Input
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-mirror-800/50 border-mirror-600"
                />
                <Input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-mirror-800/50 border-mirror-600"
                />
            </div>
            <Button onClick={handleRegister} disabled={!email || !password || loading}>
                {loading ? 'Initializing...' : 'Enter Mirror'}
            </Button>
        </div>
    ];

    return (
        <div className="min-h-screen bg-mirror-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg border-mirror-800 bg-mirror-900/50 backdrop-blur-xl shadow-2xl">
                <CardContent className="p-12 min-h-[400px] flex items-center justify-center">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="w-full flex flex-col items-center"
                    >
                        {steps[step]}
                    </motion.div>
                </CardContent>
            </Card>
        </div>
    );
}
