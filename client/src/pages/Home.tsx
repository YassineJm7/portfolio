import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { ArrowRight, Cpu, Zap, TrendingUp, Shield, Cloud, Database, Users, Wrench, BookOpen, CheckCircle2, AlertCircle, Gauge } from "lucide-react";

// Data for charts
const maintenanceEvolutionData = [
  { name: "Run to Failure", value: 40, fill: "#ef4444" },
  { name: "Preventive", value: 35, fill: "#f97316" },
  { name: "Predictive", value: 25, fill: "#22c55e" },
];

const costComparisonData = [
  { maintenance: "Corrective", cost: 100, efficiency: 20 },
  { maintenance: "Preventive", cost: 60, efficiency: 50 },
  { maintenance: "Predictive", cost: 30, efficiency: 85 },
];

const technologyAdoptionData = [
  { year: 2015, IoT: 20, BigData: 15, AI: 10 },
  { year: 2017, IoT: 40, BigData: 35, AI: 25 },
  { year: 2019, IoT: 60, BigData: 55, AI: 45 },
  { year: 2021, IoT: 75, BigData: 70, AI: 65 },
  { year: 2023, IoT: 85, BigData: 82, AI: 78 },
  { year: 2024, IoT: 90, BigData: 88, AI: 85 },
];

const gmaoFeaturesData = [
  { feature: "Data Collection", traditional: 30, modern: 95 },
  { feature: "Automation", traditional: 25, modern: 90 },
  { feature: "Analysis", traditional: 35, modern: 92 },
  { feature: "Predictive", traditional: 10, modern: 88 },
  { feature: "Mobility", traditional: 15, modern: 95 },
];

const predictiveMaintenanceTechniques = [
  { technique: "Vibration", effectiveness: 92, cost: 65, implementation: 78 },
  { technique: "Oil Analysis", effectiveness: 88, cost: 55, implementation: 72 },
  { technique: "Thermography", effectiveness: 85, cost: 70, implementation: 75 },
  { technique: "Acoustic", effectiveness: 80, cost: 60, implementation: 68 },
  { technique: "Ultrasonic", effectiveness: 87, cost: 75, implementation: 80 },
];

const gmaoToolsComparison = [
  { tool: "SAP", price: "High", features: 95, usability: 75, support: 90 },
  { tool: "Fiix", price: "Medium", features: 88, usability: 85, support: 85 },
  { tool: "UpKeep", price: "Medium", features: 82, usability: 90, support: 88 },
  { tool: "IBM Maximo", price: "High", features: 93, usability: 72, support: 88 },
  { tool: "Infor EAM", price: "High", features: 90, usability: 78, support: 85 },
];

const implementationTimeline = [
  { phase: "Planning", duration: 2, tasks: 5 },
  { phase: "Assessment", duration: 3, tasks: 8 },
  { phase: "Design", duration: 4, tasks: 12 },
  { phase: "Implementation", duration: 6, tasks: 20 },
  { phase: "Training", duration: 2, tasks: 10 },
  { phase: "Optimization", duration: 3, tasks: 15 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Maintenance 4.0</h1>
              <p className="text-xs text-slate-500">Portfolio par Mohamed Yassine Jemmali</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#concepts" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Concepts</a>
            <a href="#techniques" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Techniques</a>
            <a href="#gmao" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">GMAO 4.0</a>
            <a href="#implementation" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Mise en Place</a>
            <a href="#glossary" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Glossaire</a>
          </nav>
        </div>
      </header>

      {/* Author Info */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">MYJ</div>
            <div>
              <h3 className="font-semibold text-slate-900">Mohamed Yassine Jemmali</h3>
              <p className="text-sm text-slate-600">Élève Ingénieur en Génie Électrique • ENSIT</p>
              <p className="text-xs text-slate-500">Spécialité : Automatique et Informatique Industrielle (AII)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">Révolution Numérique</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            La Maintenance 4.0 : <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">Prédictive et Proactive</span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Découvrez comment l'IoT, le Big Data et l'IA transforment la maintenance industrielle en un levier stratégique de performance et de profitabilité.
          </p>
        </div>
      </section>

      {/* Concepts Section */}
      <section id="concepts" className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Les Fondements de la Maintenance 4.0</h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-0 shadow-lg hover:shadow-xl transition">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>IoT & IIoT</CardTitle>
              <CardDescription>Internet des Objets Industriels</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600">
              Équipement des actifs industriels de capteurs intelligents pour la collecte de données en temps réel : vibrations, température, acoustique, pression.
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>Big Data</CardTitle>
              <CardDescription>Analyse de Données Massives</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600">
              Traitement et analyse des volumes massifs de données collectées pour identifier les tendances, les anomalies et les patterns de défaillance.
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>Intelligence Artificielle</CardTitle>
              <CardDescription>Prédiction et Diagnostic</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600">
              Utilisation du Machine Learning et Deep Learning pour prédire les défaillances et optimiser la planification des interventions.
            </CardContent>
          </Card>
        </div>

        {/* Evolution Chart */}
        <Card className="border-0 shadow-lg p-6">
          <CardHeader>
            <CardTitle>Évolution des Approches de Maintenance</CardTitle>
            <CardDescription>Distribution des stratégies de maintenance dans les entreprises modernes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={maintenanceEvolutionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {maintenanceEvolutionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      {/* Predictive Maintenance Techniques */}
      <section id="techniques" className="container mx-auto px-4 py-16 bg-white/50 rounded-2xl my-8">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Techniques de Maintenance Prédictive</h3>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-blue-600" />
                Analyse Vibratoire
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Définition :</strong> Mesure des vibrations des équipements pour détecter les défauts mécaniques.</p>
              <p><strong>Applications :</strong> Pompes, moteurs, compresseurs, ventilateurs.</p>
              <p><strong>Avantages :</strong> Détection précoce de l'usure, haute précision, non-destructif.</p>
              <p><strong>Coût :</strong> Moyen • <strong>Efficacité :</strong> 92%</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-green-600" />
                Analyse d'Huile
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Définition :</strong> Analyse chimique et spectroscopique de l'huile pour identifier la contamination et la dégradation.</p>
              <p><strong>Applications :</strong> Moteurs, boîtes de vitesses, hydrauliques.</p>
              <p><strong>Avantages :</strong> Détection de contaminants, prédiction de pannes, optimisation de la durée de vie.</p>
              <p><strong>Coût :</strong> Faible • <strong>Efficacité :</strong> 88%</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                Thermographie Infrarouge
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Définition :</strong> Détection des variations de température pour identifier les problèmes thermiques et électriques.</p>
              <p><strong>Applications :</strong> Équipements électriques, connexions, joints.</p>
              <p><strong>Avantages :</strong> Détection sans contact, visualisation claire, diagnostic rapide.</p>
              <p><strong>Coût :</strong> Moyen-Élevé • <strong>Efficacité :</strong> 85%</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                Analyse Acoustique & Ultrasonique
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Définition :</strong> Mesure des émissions acoustiques et ultrasoniques pour détecter les fissures et les fuites.</p>
              <p><strong>Applications :</strong> Détection de fuites, fissures, cavitation.</p>
              <p><strong>Avantages :</strong> Détection précoce, haute sensibilité, non-destructif.</p>
              <p><strong>Coût :</strong> Moyen • <strong>Efficacité :</strong> 87%</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-lg p-6">
          <CardHeader>
            <CardTitle>Comparaison des Techniques</CardTitle>
            <CardDescription>Efficacité, coût et facilité d'implémentation des techniques prédictives</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={predictiveMaintenanceTechniques}>
                <PolarGrid />
                <PolarAngleAxis dataKey="technique" />
                <PolarRadiusAxis />
                <Radar name="Effectiveness" dataKey="effectiveness" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Cost" dataKey="cost" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                <Radar name="Implementation" dataKey="implementation" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      {/* Technologies Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Adoption des Technologies</h3>
        
        <Card className="border-0 shadow-lg p-6 mb-8">
          <CardHeader>
            <CardTitle>Croissance de l'Adoption Technologique (2015-2024)</CardTitle>
            <CardDescription>Pourcentage d'adoption de l'IoT, Big Data et IA dans les entreprises</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={technologyAdoptionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="IoT" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="BigData" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="AI" stroke="#a855f7" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-blue-600" />
                Cloud Computing
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              <p className="mb-3">La GMAO 4.0 est accessible partout et à tout moment grâce aux solutions Cloud, offrant flexibilité et scalabilité.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Accès à distance et mobilité</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Scalabilité et flexibilité</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Réduction des coûts IT</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Sécurité des Données
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">
              <p className="mb-3">Intégration sécurisée avec les systèmes d'information (ERP, MES, SIG) pour assurer la continuité des données.</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Chiffrement des données</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Conformité réglementaire</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Sauvegarde automatique</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* GMAO 4.0 Section */}
      <section id="gmao" className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">GMAO 4.0 : Comparaison et Outils</h3>
        
        <Tabs defaultValue="comparison" className="w-full mb-8">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="comparison">Comparaison</TabsTrigger>
            <TabsTrigger value="features">Fonctionnalités</TabsTrigger>
            <TabsTrigger value="tools">Outils</TabsTrigger>
          </TabsList>

          <TabsContent value="comparison">
            <Card className="border-0 shadow-lg p-6">
              <CardHeader>
                <CardTitle>GMAO Traditionnelle vs GMAO 4.0</CardTitle>
                <CardDescription>Comparaison des capacités de chaque approche</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4 font-semibold text-slate-900">Caractéristique</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-900">GMAO Traditionnelle</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-900">GMAO 4.0</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-600">Collecte de Données</td>
                        <td className="py-3 px-4 text-slate-600">Manuelle</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">Automatique (IoT)</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-600">Analyse des Données</td>
                        <td className="py-3 px-4 text-slate-600">Basique</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">Avancée (IA/ML)</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-600">Type de Maintenance</td>
                        <td className="py-3 px-4 text-slate-600">Préventive & Corrective</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">Prédictive & Proactive</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-600">Connectivité</td>
                        <td className="py-3 px-4 text-slate-600">Limitée</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">Étendue (Cloud)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-600">Assistance Technicien</td>
                        <td className="py-3 px-4 text-slate-600">Faible</td>
                        <td className="py-3 px-4 text-green-600 font-semibold">Forte (RA, Mobilité)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <Card className="border-0 shadow-lg p-6">
              <CardHeader>
                <CardTitle>Niveau de Fonctionnalités</CardTitle>
                <CardDescription>Comparaison des capacités fonctionnelles (0-100)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={gmaoFeaturesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="feature" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="traditional" fill="#ef4444" name="GMAO Traditionnelle" />
                    <Bar dataKey="modern" fill="#22c55e" name="GMAO 4.0" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools">
            <Card className="border-0 shadow-lg p-6">
              <CardHeader>
                <CardTitle>Outils GMAO 4.0 Disponibles</CardTitle>
                <CardDescription>Comparaison des principales solutions du marché</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="border border-slate-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">SAP</CardTitle>
                        <CardDescription>Enterprise Resource Planning</CardDescription>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 space-y-2">
                        <p><strong>Prix :</strong> Élevé (€€€)</p>
                        <p><strong>Fonctionnalités :</strong> 95/100</p>
                        <p><strong>Usabilité :</strong> 75/100</p>
                        <p><strong>Support :</strong> Excellent</p>
                        <p className="text-xs mt-2">Meilleur pour les grandes entreprises avec infrastructure IT robuste.</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-slate-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Fiix</CardTitle>
                        <CardDescription>Cloud-based CMMS</CardDescription>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 space-y-2">
                        <p><strong>Prix :</strong> Moyen (€€)</p>
                        <p><strong>Fonctionnalités :</strong> 88/100</p>
                        <p><strong>Usabilité :</strong> 85/100</p>
                        <p><strong>Support :</strong> Bon</p>
                        <p className="text-xs mt-2">Meilleur pour les PME cherchant une solution flexible et facile à déployer.</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-slate-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">UpKeep</CardTitle>
                        <CardDescription>Mobile-first CMMS</CardDescription>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 space-y-2">
                        <p><strong>Prix :</strong> Moyen (€€)</p>
                        <p><strong>Fonctionnalités :</strong> 82/100</p>
                        <p><strong>Usabilité :</strong> 90/100</p>
                        <p><strong>Support :</strong> Très bon</p>
                        <p className="text-xs mt-2">Meilleur pour les équipes mobiles avec interface intuitive.</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-slate-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">IBM Maximo</CardTitle>
                        <CardDescription>Enterprise Asset Management</CardDescription>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 space-y-2">
                        <p><strong>Prix :</strong> Élevé (€€€)</p>
                        <p><strong>Fonctionnalités :</strong> 93/100</p>
                        <p><strong>Usabilité :</strong> 72/100</p>
                        <p><strong>Support :</strong> Excellent</p>
                        <p className="text-xs mt-2">Meilleur pour les organisations complexes avec besoins avancés.</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Cost Analysis Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Analyse Coûts & Efficacité</h3>
        
        <Card className="border-0 shadow-lg p-6 mb-8">
          <CardHeader>
            <CardTitle>Réduction des Coûts et Amélioration de l'Efficacité</CardTitle>
            <CardDescription>Impact des différentes stratégies de maintenance sur les coûts et l'efficacité opérationnelle</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={costComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="maintenance" />
                <YAxis yAxisId="left" label={{ value: 'Coût Relatif', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: 'Efficacité (%)', angle: 90, position: 'insideRight' }} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="cost" fill="#ef4444" name="Coût Relatif" />
                <Bar yAxisId="right" dataKey="efficiency" fill="#22c55e" name="Efficacité (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Réduction des Coûts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">-30 à -70%</div>
              <p className="text-sm text-slate-600">Réduction des coûts de maintenance grâce à la prédiction des pannes</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Augmentation de la Disponibilité</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600 mb-2">+30%</div>
              <p className="text-sm text-slate-600">Réduction des temps d'arrêt non prévus des équipements</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Amélioration de la Fiabilité</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600 mb-2">+1.8x</div>
              <p className="text-sm text-slate-600">Augmentation de la vitesse de résolution des problèmes</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Implementation Section */}
      <section id="implementation" className="container mx-auto px-4 py-16 bg-white/50 rounded-2xl my-8">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Mise en Place de la Maintenance 4.0</h3>
        
        <Card className="border-0 shadow-lg p-6 mb-8">
          <CardHeader>
            <CardTitle>Timeline d'Implémentation</CardTitle>
            <CardDescription>Phases et durée estimée pour déployer une solution Maintenance 4.0</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={implementationTimeline} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="phase" type="category" width={100} />
                <Tooltip />
                <Legend />
                <Bar dataKey="duration" fill="#3b82f6" name="Durée (mois)" />
                <Bar dataKey="tasks" fill="#10b981" name="Nombre de tâches" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Étapes Clés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                <div>
                  <p className="font-semibold text-slate-900">Planification & Audit</p>
                  <p className="text-sm text-slate-600">Évaluation des besoins et des ressources existantes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                <div>
                  <p className="font-semibold text-slate-900">Sélection des Outils</p>
                  <p className="text-sm text-slate-600">Choix de la GMAO 4.0 et des capteurs IoT</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                <div>
                  <p className="font-semibold text-slate-900">Déploiement</p>
                  <p className="text-sm text-slate-600">Installation des capteurs et configuration des systèmes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">4</div>
                <div>
                  <p className="font-semibold text-slate-900">Formation & Optimisation</p>
                  <p className="text-sm text-slate-600">Formation des équipes et ajustement des processus</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Défis & Solutions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-slate-900 text-sm">❌ Défi : Coûts d'investissement élevés</p>
                <p className="text-sm text-slate-600">✅ Solution : Déploiement progressif, ROI rapide (6-12 mois)</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">❌ Défi : Résistance au changement</p>
                <p className="text-sm text-slate-600">✅ Solution : Formation complète et implication des équipes</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">❌ Défi : Intégration avec systèmes existants</p>
                <p className="text-sm text-slate-600">✅ Solution : APIs ouvertes et support technique dédié</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">❌ Défi : Qualité des données</p>
                <p className="text-sm text-slate-600">✅ Solution : Validation et nettoyage des données en amont</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Standards & Norms Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Normes et Standards</h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">ISO 55000</CardTitle>
              <CardDescription>Asset Management</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Objectif :</strong> Fournir un cadre pour la gestion des actifs.</p>
              <p><strong>Domaine :</strong> Gestion globale des actifs physiques et immatériels.</p>
              <p><strong>Bénéfices :</strong> Optimisation de la valeur des actifs, réduction des risques.</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">SAE JA1011</CardTitle>
              <CardDescription>Reliability Centered Maintenance</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Objectif :</strong> Définir la méthodologie RCM pour optimiser la maintenance.</p>
              <p><strong>Domaine :</strong> Maintenance prédictive et fiabilité des systèmes.</p>
              <p><strong>Bénéfices :</strong> Amélioration de la fiabilité, réduction des coûts.</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">AFNOR NF EN 13306</CardTitle>
              <CardDescription>Maintenance - Terminology</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-2">
              <p><strong>Objectif :</strong> Standardiser la terminologie en maintenance.</p>
              <p><strong>Domaine :</strong> Définitions et classifications des types de maintenance.</p>
              <p><strong>Bénéfices :</strong> Harmonisation des pratiques, communication claire.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Glossary Section */}
      <section id="glossary" className="container mx-auto px-4 py-16 bg-white/50 rounded-2xl my-8">
        <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Glossaire Technique</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">IoT (Internet of Things)</p>
              <p className="text-sm text-slate-600">Réseau d'objets connectés équipés de capteurs pour collecter et partager des données.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">IIoT (Industrial IoT)</p>
              <p className="text-sm text-slate-600">Application de l'IoT dans le contexte industriel pour la maintenance prédictive.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">GMAO</p>
              <p className="text-sm text-slate-600">Gestion de la Maintenance Assistée par Ordinateur - logiciel de gestion des interventions.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">APM (Asset Performance Management)</p>
              <p className="text-sm text-slate-600">Ensemble de solutions pour optimiser la performance et la disponibilité des actifs.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">MES (Manufacturing Execution System)</p>
              <p className="text-sm text-slate-600">Système d'exécution de la fabrication en temps réel.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">ERP (Enterprise Resource Planning)</p>
              <p className="text-sm text-slate-600">Système de gestion intégré de l'ensemble des ressources de l'entreprise.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">Big Data</p>
              <p className="text-sm text-slate-600">Ensembles de données massives et complexes nécessitant des outils d'analyse avancés.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">Machine Learning</p>
              <p className="text-sm text-slate-600">Technique d'IA permettant aux systèmes d'apprendre à partir des données.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">RCM (Reliability Centered Maintenance)</p>
              <p className="text-sm text-slate-600">Méthodologie de maintenance basée sur la fiabilité et la criticité des équipements.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">TPM (Total Productive Maintenance)</p>
              <p className="text-sm text-slate-600">Approche holistique impliquant tous les employés dans la maintenance préventive.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">MTTR (Mean Time To Repair)</p>
              <p className="text-sm text-slate-600">Temps moyen nécessaire pour réparer un équipement après une défaillance.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-slate-900">MTBF (Mean Time Between Failures)</p>
              <p className="text-sm text-slate-600">Temps moyen entre deux défaillances d'un équipement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white">
        <h3 className="text-3xl font-bold mb-8 text-center">Études de Cas : Usines Connectées</h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur">
            <h4 className="text-xl font-semibold mb-3">Schneider Electric - EcoStruxure</h4>
            <p className="text-sm text-blue-100 mb-4">Plateforme intégrée pour la gestion des actifs et l'optimisation énergétique.</p>
            <ul className="text-xs text-blue-100 space-y-2">
              <li>✓ Réduction des coûts énergétiques de 20-30%</li>
              <li>✓ Augmentation de la disponibilité de 25%</li>
              <li>✓ Maintenance prédictive pour 10 000+ équipements</li>
            </ul>
          </div>

          <div className="bg-white/10 p-6 rounded-lg backdrop-blur">
            <h4 className="text-xl font-semibold mb-3">Siemens - MindSphere</h4>
            <p className="text-sm text-blue-100 mb-4">Plateforme IoT pour la collecte et l'analyse de données industrielles.</p>
            <ul className="text-xs text-blue-100 space-y-2">
              <li>✓ Réduction des temps d'arrêt de 40%</li>
              <li>✓ Amélioration de la productivité de 15%</li>
              <li>✓ Prédiction des pannes avec 95% de précision</li>
            </ul>
          </div>

          <div className="bg-white/10 p-6 rounded-lg backdrop-blur">
            <h4 className="text-xl font-semibold mb-3">SAP - Maintenance Prédictive</h4>
            <p className="text-sm text-blue-100 mb-4">Solutions GMAO 4.0 intégrées avec ERP pour optimisation globale.</p>
            <ul className="text-xs text-blue-100 space-y-2">
              <li>✓ ROI en 8-12 mois</li>
              <li>✓ Réduction des coûts de maintenance de 35%</li>
              <li>✓ Intégration complète avec systèmes existants</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t border-slate-200 mt-16">
        <div className="text-center text-slate-600 text-sm space-y-2">
          <p className="font-semibold">Portfolio Maintenance 4.0 et GMAO 4.0</p>
          <p>Auteur : Mohamed Yassine Jemmali</p>
          <p>Élève Ingénieur en Génie Électrique • ENSIT • Spécialité : AII</p>
          <p className="text-xs mt-4">Basé sur les documents : Maintenance in Industry 4.0, GMAO et GMAO 4.0, Chapitre 2 Maintenance 4.0</p>
          <p className="text-xs">© 2024 - Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}
