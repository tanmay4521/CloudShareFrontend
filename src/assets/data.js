import { 
  Rocket,
  ShieldCheck,
  Share2,
  MonitorSmartphone,
  UploadCloud,
  Users,
  HelpCircle,
  FileText,
  LayoutDashboard,
  Receipt,
  CreditCard,
  Files,
  Upload
} from "lucide-react";
import { Quote, User } from "lucide-react";

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" }
];

export const heroSection = {
  title: "Fast. Secure. Unlimited File Sharing.",
  subtitle:
    "Upload, store, and share your files with lightning speed and enterprise-grade security. Simple, clean, and built for everyone.",
  ctaPrimary: "Upload Now",
  ctaSecondary: "Learn More",
  icon: UploadCloud,
};

export const features = [
  {
    id: 1,
    title: "Secure Storage",
    description:
      "Your files are encrypted and stored securely in our cloud infrastructure.",
    iconName: "Shield",
    iconColor: "text-purple-500"
  },
  {
    id: 2,
    title: "Simple Sharing",
    description:
      "Share files with anyone using secure links that you control.",
    iconName: "Share2",
    iconColor: "text-indigo-500"
  },
  {
    id: 3,
    title: "Flexible Credits",
    description:
      "Pay only for what you use with our credit-based system.",
    iconName: "CreditCard",
    iconColor: "text-blue-500"
  },
  {
    id: 4,
    title: "File Management",
    description:
      "Organize, preview and manage your files from any device.",
    iconName: "FileText",
    iconColor: "text-rose-500"
  },
  {
    id: 5,
    title: "Easy File Upload",
    description:
      "Quickly upload your files with our intuitive drag-and-drop interface.",
    iconName: "ArrowUpCircle",
    iconColor: "text-green-500"
  },
  {
    id: 6,
    title: "Transaction History",
    description:
      "Keep track of all your credit purchases and usage.",
    iconName: "Clock",
    iconColor: "text-yellow-500"
  }
];

export const pricingPlans = [
  {
    name: "Free",
    price: "₹0",
    description: "Perfect for getting started",
    icon: FileText,
    highlighted: false,
    cta:"Get Started",
    features: [
      "5 file uploads",
      "Basic File Sharing",
      "7-day file retention",
      "Email Support"
    ]
  },
  {
    name: "Premium",
    price: "₹500",
    description: "For individuals with larger needs",
    icon: UploadCloud,
    cta:"Choose Premium",
    highlighted: true,
    features: [
      "500 file uploads",
      "Advanced file Sharing",
      "30-day file retention",
      "Priority email support",
      "File analytics"
    ]
  },
  {
    name: "Ultimate",
    price: "₹2500",
    description: "For teams and businesses",
    icon: Users,
    cta:"Choose Ultimate",
    highlighted: false,
    features: [
      "5000 file uploads",
      "Team Sharing capabilities",
      "Unlimited file retention",
      "Advanced analytics",
      "API access",
      "24/7 Priority Support"
    ]
  }
];


export const faqList = [
  {
    question: "Is CloudShare free to use?",
    answer:
      "Yes! You get 2GB cloud storage for free. Upgrade plans are available for more storage.",
    icon: HelpCircle
  },
  {
    question: "Are my files secure?",
    answer:
      "All files are encrypted with industry-standard AES-256 encryption.",
    icon: ShieldCheck
  },
  {
    question: "Can I upload large files?",
    answer:
      "Yes! There is no limit on file size for Pro and Premium users.",
    icon: UploadCloud
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Free users get email support. Pro & Premium users get priority or 24/7 support.",
    icon: Users
  }
];


export const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Freelance Designer",
    message:
      "CloudShare has completely changed the way I deliver files to clients. Fast, simple, and super secure. I love the clean UI!",
    icon: Quote,
    company:"CreativeMinds Inc.",
    rating:5,
    image:
      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  },
  {
    name: "Priya Verma",
    role: "Software Developer",
    company:"TechSolutions Ltd.",
    message:
      "The Premium plan is absolutely worth it. Upload speeds are amazing, and the file analytics help me track everything easily.",
    icon: Quote,
    rating:4,
    image:
      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  },
  {
    name: "Rahul Mehta",
    role: "Business Owner",
    company:"Self-employed.",
    rating:5,
    message:
      "Our team uses CloudShare daily for sharing documents. The Ultimate plan with team controls is a game-changer.",
    icon: Quote,
    image:
      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  }
];



export const footerLinks = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Help Center", href: "/help" },
  { name: "Community", href: "/community" }
];

export const SIDE_MENU_DATA=[
  {
    id:"01",
    label:"Dashboard",
    icon: LayoutDashboard,
    path:"/dashboard",
  },
  {
    id:"02",
    label:"Upload",
    icon: Upload,
    path:"/upload",
  },
  {
    id:"03",
    label:"My Files",
    icon: Files,
    path:"/my-files",
  },
  {
    id:"04",
    label:"Subscriptions",
    icon: CreditCard,
    path:"/subscriptions",
  },
  {
    id:"05",
    label:"Transactions",
    icon: Receipt,
    path:"/transactions",
  }
]