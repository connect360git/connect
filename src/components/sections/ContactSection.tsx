"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Rocket, Shield } from "lucide-react";
import { COUNTRIES } from "@/components/constants";

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    company: "",
    challenge: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Mensagem enviada com sucesso!",
          description: "Nossa equipe entrará em contato em breve.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          country: "",
          company: "",
          challenge: "",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Erro ao enviar mensagem",
          description: data.error || "Por favor, tente novamente.",
        });
      }
    } catch {
      toast({
        variant: "destructive",
        title: "Erro ao enviar mensagem",
        description: "Por favor, tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradient — multi-stop vertical */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0a1628 0%, #0c1a30 25%, #0e1e38 50%, #0c1a30 75%, #081420 100%)",
        }}
      />

      {/* Top blue glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 100% at 50% 0%, rgba(0, 80, 180, 0.12) 0%, rgba(0, 60, 140, 0.08) 30%, transparent 60%)",
        }}
      />

      {/* Center accent glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 40%, rgba(0, 163, 255, 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Subtle vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 0%, transparent 40%, rgba(8, 16, 32, 0.3) 60%, rgba(6, 12, 28, 0.5) 80%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#00A3FF] text-sm font-bold tracking-widest uppercase mb-4 font-heading">Contato</p>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6 font-heading leading-tight">
              Pronto para conectar o seu negócio ao <span className="bg-gradient-to-r from-[#00A3FF] via-[#00D4FF] to-[#99DDFF] bg-clip-text text-transparent">próximo nível</span>?
            </h2>
            <p className="text-base sm:text-lg text-[#D0D0D0] font-body leading-relaxed">
              Preencha o formulário abaixo e nossa equipe entra em contato para um diagnóstico
              gratuito e sem compromisso.
            </p>
          </div>

          <Card className="bg-gradient-to-b from-[#151d2e] to-[#0c1222] border border-[#2a3a50]">
            <CardContent className="p-5 sm:p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white font-heading">
                      Nome completo *
                    </Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] font-body"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white font-heading">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] font-body"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white font-heading">
                      WhatsApp (com DDI) *
                    </Label>
                    <Input
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] font-body"
                      placeholder="+55 11 99999-9999"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-white font-heading">
                      País onde está localizado *
                    </Label>
                    <Select
                      value={formData.country}
                      onValueChange={(value) => setFormData({ ...formData, country: value })}
                    >
                      <SelectTrigger className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] font-body">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#151d2e] border-[#2a3a50]">
                        {COUNTRIES.map((country) => (
                          <SelectItem
                            key={country}
                            value={country}
                            className="text-white focus:bg-[#2a2a2a] focus:text-white font-body"
                          >
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-white font-heading">
                    Nome da empresa/@redes sociais
                  </Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] font-body"
                    placeholder="Nome da sua empresa ou @perfil"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="challenge" className="text-white font-heading">
                    Qual é o seu maior desafio hoje?
                  </Label>
                  <Textarea
                    id="challenge"
                    value={formData.challenge}
                    onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                    className="bg-[#0c1222] border-[#2a3a50] text-white focus:border-[#00A3FF] focus:ring-[#00A3FF] min-h-[100px] font-body"
                    placeholder="Conte-nos sobre seus desafios..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 ring-1 ring-white/10 shadow-[0_10px_40px_-10px_rgba(0,163,255,0.6)] hover:shadow-[0_15px_50px_-10px_rgba(0,163,255,0.8)] transition-all duration-300 relative overflow-hidden text-sm font-semibold text-white tracking-tight bg-gradient-to-tr from-[#00A3FF] to-[#0066FF] border-2 rounded-full py-4 px-6 font-heading hover:scale-105 hover:border-white/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.3)' }}
                >
                  <span className="shine-effect absolute w-[100px] h-full bg-gradient-to-r from-transparent via-white/80 to-transparent top-0 -left-[100px] opacity-60 pointer-events-none group-hover:animate-shine" />
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Rocket className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      Diagnóstico gratuito
                    </>
                  )}
                </button>

                <style>{`
                  @keyframes shine {
                    0% { left: -100px; }
                    60% { left: 100%; }
                    100% { left: 100%; }
                  }
                  .animate-shine {
                    animation: shine 1.5s ease-out infinite;
                  }
                `}</style>

                <div className="flex items-center justify-center gap-2 text-sm text-[#8A8A8A] font-body">
                  <Shield className="h-4 w-4" />
                  <span>Seus dados estão seguros. Não enviamos spam.</span>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
