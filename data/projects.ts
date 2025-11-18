export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Modern bir e-ticaret platformu. Kullanıcılar ürünleri görüntüleyebilir, sepete ekleyebilir ve güvenli ödeme yapabilir.",
    technologies: ["React", "TypeScript", "Next.js", "TailwindCSS", "MongoDB"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
    liveUrl: "https://example.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Takım çalışması için geliştirilmiş görev yönetim uygulaması. Gerçek zamanlı güncellemeler ve kullanıcı dostu arayüz.",
    technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
  },
  {
    id: 3,
    title: "Social Media Dashboard",
    description: "Sosyal medya hesaplarınızı tek bir yerden yönetebileceğiniz kapsamlı bir dashboard uygulaması.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "React Query"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
    liveUrl: "https://example.com",
  },
  {
    id: 4,
    title: "Weather Forecast App",
    description: "Güncel hava durumu bilgilerini gösteren, kullanıcı dostu bir mobil uygulama.",
    technologies: ["React Native", "TypeScript", "API Integration"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
  },
  {
    id: 5,
    title: "Blog Platform",
    description: "Modern ve hızlı bir blog platformu. Markdown desteği, SEO optimizasyonu ve admin paneli içerir.",
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "MDX"],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
    liveUrl: "https://example.com",
  },
  {
    id: 6,
    title: "Fitness Tracking App",
    description: "Kişisel fitness hedeflerinizi takip edebileceğiniz, ilerlemenizi görselleştirebileceğiniz bir uygulama.",
    technologies: ["React Native", "Firebase", "Redux", "Charts"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
    githubUrl: "https://github.com/h-attam",
  },
];


