'use client';

import React, { useState } from 'react';
import { 
  Code, 
  Rocket, 
  Users, 
  Award, 
  DollarSign, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Send,
  Briefcase,
  GraduationCap,
  Target,
  Settings,
  ChevronDown,
  Mail,
  Linkedin,
  Github,
  TrendingUp,
  Shield,
  Zap,
  Database
} from 'lucide-react';

export const JobLanding = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    portfolio: '',
    message: ''
  });

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Formulario enviado! En producción, esto enviaría los datos a tu backend.');
    console.log('Datos del formulario:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-2 mb-6">
              <span className="text-purple-300 font-semibold">🚀 Oferta Especial 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Desarrollador
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Full Stack Senior</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Únete a nuestro equipo tech y lidera el desarrollo de soluciones innovadoras con las últimas tecnologías
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-3">
                <div className="flex items-center gap-2 text-white">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <span className="font-semibold">45K - 65K €</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-3">
                <div className="flex items-center gap-2 text-white">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  <span className="font-semibold">Jerez de la Frª (Híbrido)</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-3">
                <div className="flex items-center gap-2 text-white">
                  <Clock className="w-5 h-5 text-purple-400" />
                  <span className="font-semibold">Jornada Completa</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => document.getElementById('application')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-2xl"
            >
              Contacta Ahora
            </button>
          </div>
        </div>
      </div>

      {/* Objetivos */}
      <div className="bg-slate-800/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
              <Target className="w-10 h-10 text-purple-400" />
              Objetivos del Puesto
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Liderar el desarrollo de aplicaciones web robustas y escalables utilizando tecnologías modernas',
                'Garantizar la arquitectura técnica óptima de las soluciones digitales de la empresa',
                'Impulsar la innovación tecnológica y las mejores prácticas de desarrollo en el equipo',
                'Reducir tiempo de desarrollo mediante componentes reutilizables y automatización'
              ].map((objetivo, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-900/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-gray-200">{objetivo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Funciones y Responsabilidades */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
              <Settings className="w-10 h-10 text-pink-400" />
              Funciones y Responsabilidades
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                  <Code className="w-6 h-6" />
                  Desarrollo
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Diseñar y desarrollar aplicaciones web completas (frontend y backend)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Implementar APIs RESTful y microservicios con arquitectura limpia</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Desarrollar pruebas unitarias, de integración y end-to-end</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-pink-400 mb-4 flex items-center gap-2">
                  <Users className="w-6 h-6" />
                  Liderazgo
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Realizar code reviews y mentorizar desarrolladores junior/mid-level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Participar en ceremonias ágiles: daily stand-ups, sprint planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Proponer mejoras técnicas en arquitectura y stack tecnológico</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Optimización
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Optimizar rendimiento de aplicaciones y bases de datos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Gestionar CI/CD con Docker, Kubernetes y plataformas cloud</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Integrar servicios de terceros y APIs externas</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Calidad y Seguridad
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Garantizar calidad mediante estándares y pruebas automatizadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Implementar mejores prácticas de seguridad (OWASP, cifrado)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Documentar arquitectura y mantener código actualizado</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stack Tecnológico */}
      <div className="bg-slate-800/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
              <Code className="w-10 h-10 text-pink-400" />
              Stack Tecnológico Principal
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-purple-900/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-8 h-8 text-purple-400" />
                  <h3 className="text-xl font-bold text-purple-400">Frontend</h3>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    React & TypeScript
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    Next.js
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    Tailwind CSS
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-pink-900/50 to-slate-900/50 border border-pink-500/30 rounded-xl p-6 hover:border-pink-500/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Settings className="w-8 h-8 text-pink-400" />
                  <h3 className="text-xl font-bold text-pink-400">Backend</h3>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    Node.js & Express
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    NestJS
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    API RESTful
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/50 to-slate-900/50 border border-blue-500/30 rounded-xl p-6 hover:border-blue-500/60 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-8 h-8 text-blue-400" />
                  <h3 className="text-xl font-bold text-blue-400">Bases de Datos</h3>
                </div>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    PostgreSQL
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    MongoDB
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    Redis
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-900/50 to-slate-900/50 border border-green-500/30 rounded-xl p-6 hover:border-green-500/60 transition-all md:col-span-3">
                <div className="flex items-center gap-3 mb-4">
                  <Rocket className="w-8 h-8 text-green-400" />
                  <h3 className="text-xl font-bold text-green-400">DevOps & Cloud</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      AWS (EC2, S3, Lambda, RDS)
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Docker & Kubernetes
                    </li>
                  </ul>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Jenkins & CI/CD
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Git (GitHub, GitLab)
                    </li>
                  </ul>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Jira & Confluence
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      Metodologías Ágiles
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Requisitos */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
              <GraduationCap className="w-10 h-10 text-yellow-400" />
              Requisitos del Candidato Ideal
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border border-slate-700 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Briefcase className="w-6 h-6 text-purple-400" />
                  Experiencia Requerida
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span><strong>Mínimo 5 años</strong> en desarrollo full stack profesional</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span><strong>Al menos 2 años</strong> liderando proyectos o equipos técnicos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span>Dominio de <strong>React, Node.js</strong> y bases de datos SQL/NoSQL</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span>Experiencia con <strong>Docker, Kubernetes</strong> y plataformas cloud</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span>Control de versiones con <strong>Git</strong> y metodologías ágiles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                    <span>Experiencia en e-commerce, SaaS o fintech <em>(valorable)</em></span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-slate-900/80 to-pink-900/30 border border-slate-700 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-pink-400" />
                  Formación y Certificaciones
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span><strong>Grado universitario</strong> en Ingeniería Informática, Desarrollo de Software o afines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <span><strong>Inglés nivel B2</strong> o superior (lectura técnica)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                    <span>Certificaciones <strong>AWS</strong> (Developer/Solutions Architect) <em>(deseable)</em></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                    <span>Certificaciones en <strong>metodologías ágiles</strong> (Scrum Master, PO) <em>(deseable)</em></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                    <span>Certificaciones específicas en <strong>React, Node.js, Docker</strong> <em>(valorable)</em></span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Competencias */}
            <div className="mt-8 bg-gradient-to-br from-slate-800/80 to-blue-900/30 border border-slate-700 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Target className="w-6 h-6 text-blue-400" />
                Competencias Clave
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-blue-400 mb-3">Técnicas</h4>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• Arquitectura de software</li>
                    <li>• Patrones de diseño</li>
                    <li>• APIs RESTful</li>
                    <li>• Testing automatizado</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-purple-400 mb-3">Blandas</h4>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• Liderazgo técnico</li>
                    <li>• Comunicación efectiva</li>
                    <li>• Resolución de problemas</li>
                    <li>• Capacidad de mentoría</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-pink-400 mb-3">Actitudinales</h4>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• Proactividad</li>
                    <li>• Aprendizaje continuo</li>
                    <li>• Atención al detalle</li>
                    <li>• Orientación a resultados</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Beneficios */}
      <div className="bg-slate-800/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
              <Award className="w-10 h-10 text-yellow-400" />
              Qué Ofrecemos
            </h2>
            <p className="text-gray-300 text-center mb-12 text-lg">Un paquete completo de beneficios para tu desarrollo profesional</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                { icon: DollarSign, title: 'Bonus hasta 15%', desc: 'Del salario base por objetivos anuales', color: 'green' },
                { icon: Award, title: 'Seguro Médico', desc: 'Privado incluido para ti y tu familia', color: 'blue' },
                { icon: Settings, title: 'Equipamiento Premium', desc: 'MacBook Pro o equivalente + periféricos', color: 'purple' },
                { icon: GraduationCap, title: 'Formación Continua', desc: '800€ mensuales para cursos y conferencias', color: 'yellow' },
                { icon: MapPin, title: 'Trabajo Híbrido', desc: '3 días oficina / 2 días remoto flexible', color: 'pink' },
                { icon: Clock, title: 'Horario Flexible', desc: 'Entrada entre 8:00-10:00 AM', color: 'indigo' }
              ].map((benefit, index) => {
                const colorClasses = {
                  green: 'from-green-800/80 to-emerald-800/30 border-green-700',
                  blue: 'from-blue-800/80 to-cyan-800/30 border-blue-700',
                  purple: 'from-purple-800/80 to-violet-800/30 border-purple-700',
                  yellow: 'from-yellow-800/80 to-orange-800/30 border-yellow-700',
                  pink: 'from-pink-800/80 to-rose-800/30 border-pink-700',
                  indigo: 'from-indigo-800/80 to-blue-800/30 border-indigo-700'
                };
                return (
                  <div key={index} className={`bg-gradient-to-br ${colorClasses[benefit.color as keyof typeof colorClasses]} border rounded-xl p-6 hover:border-opacity-80 transition-all hover:transform hover:scale-105`}>
                    <benefit.icon className="w-12 h-12 text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-gray-300">{benefit.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border border-slate-700 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Rocket className="w-6 h-6 text-purple-400" />
                Beneficios Adicionales
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Guardias rotativas compensadas económicamente</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Plan de carrera: evolución a Tech Lead o Arquitecto</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Ambiente de trabajo colaborativo e innovador</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Eventos y conferencias tech pagadas</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Viajes ocasionales (3-4 veces/año)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Licencias de software y herramientas premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Equipo y Posición */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
              <Users className="w-10 h-10 text-blue-400" />
              Tu Equipo y Posición
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-8">
                <h3 className="text-xl font-bold text-purple-400 mb-4">Reportas a:</h3>
                <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
                  <p className="text-white font-semibold">Tech Lead / Director de Tecnología (CTO)</p>
                  <p className="text-gray-400 text-sm mt-2">Dentro del Departamento de Tecnología</p>
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-8">
                <h3 className="text-xl font-bold text-pink-400 mb-4">Lideras a:</h3>
                <div className="space-y-3">
                  <div className="bg-pink-900/30 border border-pink-500/30 rounded-lg p-3">
                    <p className="text-white">2 × Desarrolladores Full Stack Junior</p>
                  </div>
                  <div className="bg-pink-900/30 border border-pink-500/30 rounded-lg p-3">
                    <p className="text-white">1 × Desarrollador Frontend Mid-level</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/30 border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-bold text-blue-400 mb-6">Colaboras con:</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Producto/UX-UI</p>
                  <p className="text-gray-400 text-sm">Definición de requisitos y diseño</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">QA/Testing</p>
                  <p className="text-gray-400 text-sm">Pruebas de calidad y bugs</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">DevOps</p>
                  <p className="text-gray-400 text-sm">Despliegues e infraestructura</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Marketing Digital</p>
                  <p className="text-gray-400 text-sm">Analytics y SEO</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Atención al Cliente</p>
                  <p className="text-gray-400 text-sm">Resolución de incidencias</p>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Seguridad IT</p>
                  <p className="text-gray-400 text-sm">Políticas de seguridad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proceso de Selección */}
      <div className="bg-slate-800/50 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
              <Rocket className="w-10 h-10 text-purple-400" />
              Proceso de Selección
            </h2>
            <p className="text-gray-300 text-center mb-12">Un proceso transparente y ágil en 5 pasos</p>
            
            <div className="space-y-4">
              {[
                { 
                  num: '1', 
                  title: 'Screening Inicial', 
                  desc: 'Revisión de CV y portfolio de proyectos',
                  time: '24-48h'
                },
                { 
                  num: '2', 
                  title: 'Prueba Técnica', 
                  desc: 'Desarrollo de aplicación full stack (3-4 horas)',
                  time: '1 semana'
                },
                { 
                  num: '3', 
                  title: 'Entrevista Técnica', 
                  desc: 'Revisión de prueba y preguntas técnicas profundas',
                  time: '1.5 horas'
                },
                { 
                  num: '4', 
                  title: 'Entrevista Cultural', 
                  desc: 'Fit con valores de empresa y equipo',
                  time: '45 min'
                },
                { 
                  num: '5', 
                  title: 'Propuesta Final', 
                  desc: 'Reunión con CTO/Tech Lead y oferta económica',
                  time: '30 min'
                }
              ].map((step, index) => (
                <div key={index} className="bg-gradient-to-r from-slate-800/80 to-purple-800/30 border border-slate-700 rounded-xl p-6 hover:border-purple-500/60 transition-all">
                  <div className="flex items-center gap-6">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                      {step.num}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                      <p className="text-gray-300">{step.desc}</p>
                    </div>
                    <div className="bg-purple-900/50 border border-purple-500/30 rounded-lg px-4 py-2">
                      <p className="text-purple-300 font-semibold text-sm">{step.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-green-900/30 to-slate-900/50 border border-green-500/30 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-2">Proceso completo: 2-3 semanas aproximadamente</p>
                  <p className="text-gray-300 text-sm">Te mantendremos informado en cada etapa. La comunicación y transparencia son importantes para nosotros.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">  
            <div className="border-t border-slate-800 pt-8 text-center text-gray-400">
              <p className="mb-2">© 2026 IPE II - DAM. Todos los derechos reservados.</p>
              <p className="text-sm">Departamento de Tecnología - Innovando el futuro</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};