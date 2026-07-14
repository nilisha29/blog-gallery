import { slugify } from "../utils/slugify";

import react from "../assets/images/react.jpg";
import reactCode from "../assets/images/react-code.jpg";
import reactComponents from "../assets/images/react-components.jpg";

import javascript from "../assets/images/javascript.jpg";
import javascriptCode from "../assets/images/javascript-code.jpg";
import developerTyping from "../assets/images/developer-typing.jpg";

import artificialIntelligence from "../assets/images/artificial-intelligence.jpg";
import aiRobot from "../assets/images/ai-robot.jpg";
import machineLearning from "../assets/images/machine-learning.jpg";

import cybersecurity from "../assets/images/cybersecurity.jpg";
import securityLock from "../assets/images/security-lock.jpg";
import networkSecurity from "../assets/images/network-security.jpg";

import pokhara from "../assets/images/pokhara.jpg";
import phewaLake from "../assets/images/phewa-lake.jpg";
import sarangkot from "../assets/images/sarangkot.jpg";

import mustang from "../assets/images/mustang.jpg";
import mustangRoad from "../assets/images/mustang-road.jpg";
import mustangVillage from "../assets/images/mustang-village.jpg";

import everest from "../assets/images/everest.jpg";
import everestBaseCamp from "../assets/images/everest-base-camp.jpg";
import everestSunrise from "../assets/images/everest-sunrise.jpg";

import begnasLake from "../assets/images/begnas-lake.jpg";
import devisFall from "../assets/images/devis-fall.jpg";
import worldPeacePagoda from "../assets/images/world-peace-pagoda.jpg";

import healthyHabits from "../assets/images/healthy-habits.jpg";
import morningRun from "../assets/images/morning-run.jpg";
import healthyBreakfast from "../assets/images/healthy-breakfast.jpg";

import meditation from "../assets/images/meditation.jpg";
import outdoorYoga from "../assets/images/outdoor-yoga.jpg";
import peacefulNature from "../assets/images/peaceful-nature.jpg";

import workspace from "../assets/images/workspace.jpg";
import deskSetup from "../assets/images/desk-setup.jpg";
import Office from "../assets/images/office.jpg";

import healthyFood from "../assets/images/healthy-food.jpg";
import freshSalad from "../assets/images/fresh-salad.jpg";
import fruitBowl from "../assets/images/fruit-bowl.jpg";

export const blogs = [
  {
    id: 1,
    title: "Getting Started with React",
    slug: slugify("Getting Started with React"),
    category: "Tech",
    author: "John Doe",
    date: "2026-07-12",
    shortDescription:
      "Learn the fundamentals of React and discover how component-based development makes building modern web applications easier and efficient.",
    content:
      "React is one of the most popular JavaScript libraries for building modern user interfaces. It introduces a component-based architecture, allowing developers to divide complex applications into smaller, reusable components that are easier to manage and maintain.\n\nIn this guide, you'll learn the core concepts of React including JSX, components, props, state, and hooks. Understanding these fundamentals provides a strong foundation before moving on to advanced topics like routing, state management, and API integration.\n\nBy practicing with small projects and reusable components, you'll gain confidence in building scalable and responsive web applications using React.",
    coverImage: react,

    images: [
      {
        id: 1,
        title: "React Code",
        slug: slugify("React Code"),
        image: reactCode,
        description:
          "A React project being developed in Visual Studio Code."
      },
      {
        id: 2,
        title: "React Components",
        slug: slugify("React Components"),
        image: reactComponents,
        description:
          "Visualization of reusable React components working together."
      }
    ]
  },

  {
    id: 2,
    title: "Modern JavaScript (ES6+) Features",
    slug: slugify("Modern JavaScript (ES6+) Features"),
    category: "Tech",
    author: "Emily Carter",
    date: "2026-07-10",
    shortDescription:
      "Explore the powerful ES6+ features that simplify JavaScript development and improve code readability.",
    content:
      "Modern JavaScript introduced many useful features including arrow functions, template literals, destructuring, spread operators, promises, and async/await. These features reduce boilerplate code while making applications easier to understand.\n\nDevelopers use ES6+ syntax in almost every modern frontend framework including React. Mastering these concepts not only improves productivity but also helps write cleaner and more maintainable applications.\n\nUnderstanding modern JavaScript is an essential step before learning advanced frontend libraries and frameworks.",
    coverImage: javascript,

    images: [
      {
        id: 1,
        title: "JavaScript Code",
        slug: slugify("JavaScript Code"),
        image: javascriptCode,
        description:
          "Modern JavaScript syntax displayed inside a code editor."
      },
      {
        id: 2,
        title: "Developer Coding",
        slug: slugify("Developer Coding"),
        image: developerTyping,
        description:
          "A software developer writing JavaScript on a laptop."
      }
    ]
  },

  {
    id: 3,
    title: "Introduction to Artificial Intelligence",
    slug: slugify("Introduction to Artificial Intelligence"),
    category: "Tech",
    author: "Sophia Wilson",
    date: "2026-07-08",
    shortDescription:
      "Understand how Artificial Intelligence is transforming industries through automation, prediction, and intelligent decision-making.",
    content:
      "Artificial Intelligence enables computer systems to perform tasks that traditionally required human intelligence. From image recognition and natural language processing to recommendation systems and autonomous vehicles, AI is becoming part of everyday life.\n\nMachine learning, a branch of AI, allows computers to learn from data and continuously improve their predictions without being explicitly programmed. Businesses increasingly rely on AI to automate repetitive tasks and analyze large datasets efficiently.\n\nAs AI continues to evolve, understanding its basic concepts becomes valuable for developers, businesses, and technology enthusiasts alike.",
    coverImage: artificialIntelligence,

    images: [
      {
        id: 1,
        title: "AI Robot",
        slug: slugify("AI Robot"),
        image: aiRobot,
        description:
          "Artificial intelligence represented through a futuristic humanoid robot."
      },
      {
        id: 2,
        title: "Machine Learning",
        slug: slugify("Machine Learning"),
        image: machineLearning,
        description:
          "Visual representation of machine learning and intelligent data analysis."
      }
    ]
  },

  {
    id: 4,
    title: "Cybersecurity Best Practices",
    slug: slugify("Cybersecurity Best Practices"),
    category: "Tech",
    author: "Michael Brown",
    date: "2026-07-05",
    shortDescription:
      "Discover practical cybersecurity habits that help protect personal information and online accounts.",
    content:
      "Cybersecurity has become increasingly important as people rely on digital platforms for communication, banking, shopping, and work. Protecting sensitive information requires both secure technology and responsible user behavior.\n\nSimple practices such as creating strong passwords, enabling two-factor authentication, updating software regularly, and avoiding suspicious links can significantly reduce online security risks.\n\nWhether you're a student, professional, or business owner, following basic cybersecurity principles helps keep your digital identity safe from common threats.",
    coverImage: cybersecurity,

    images: [
      {
        id: 1,
        title: "Security Lock",
        slug: slugify("Security Lock"),
        image: securityLock,
        description:
          "Digital lock representing secure authentication and data protection."
      },
      {
        id: 2,
        title: "Network Security",
        slug: slugify("Network Security"),
        image: networkSecurity,
        description:
          "Secure computer networks protected against cyber threats."
      }
    ]
  },

    {
    id: 5,
    title: "Top Places to Visit in Nepal",
    slug: slugify("Top Places to Visit in Nepal"),
    category: "Travel",
    author: "David Smith",
    date: "2026-07-03",
    shortDescription:
      "Discover Nepal's most popular travel destinations, from peaceful lakes to breathtaking mountain landscapes.",
    content:
      "Nepal is famous for its natural beauty, cultural heritage, and welcoming people. Whether you enjoy adventure, nature, or historical landmarks, Nepal offers unforgettable experiences for every traveler.\n\nPopular destinations include Pokhara, Chitwan National Park, Lumbini, Rara Lake, and the Himalayan region. Each place has its own unique attractions, local traditions, and stunning scenery.\n\nPlanning your trip according to the season and exploring beyond the popular tourist spots can make your journey even more memorable.",
    coverImage: pokhara,

    images: [
      {
        id: 1,
        title: "Phewa Lake",
        slug: slugify("Phewa Lake"),
        image: phewaLake,
        description:
          "The beautiful Phewa Lake reflecting the surrounding mountains in Pokhara."
      },
      {
        id: 2,
        title: "Sarangkot Sunrise",
        slug: slugify("Sarangkot Sunrise"),
        image: sarangkot,
        description:
          "A breathtaking sunrise view over the Annapurna mountain range from Sarangkot."
      }
    ]
  },

  {
    id: 6,
    title: "Exploring Mustang Valley",
    slug: slugify("Exploring Mustang Valley"),
    category: "Travel",
    author: "Emma Johnson",
    date: "2026-06-30",
    shortDescription:
      "Experience the unique landscapes, ancient culture, and adventurous roads of Mustang Valley.",
    content:
      "Mustang is one of Nepal's most fascinating destinations, known for its dramatic landscapes and Tibetan-influenced culture. The region offers spectacular mountain views, ancient monasteries, and peaceful villages.\n\nTravelers can explore traditional settlements, enjoy local hospitality, and witness breathtaking scenery throughout the journey.\n\nWhether by jeep or trekking, Mustang provides an unforgettable adventure for anyone seeking something beyond the typical tourist route.",
    coverImage: mustang,

    images: [
      {
        id: 1,
        title: "Mustang Road",
        slug: slugify("Mustang Road"),
        image: mustangRoad,
        description:
          "Scenic mountain roads leading through the beautiful Mustang region."
      },
      {
        id: 2,
        title: "Mustang Village",
        slug: slugify("Mustang Village"),
        image: mustangVillage,
        description:
          "A traditional village showcasing the rich culture of Upper Mustang."
      }
    ]
  },

  {
    id: 7,
    title: "Everest Base Camp Guide",
    slug: slugify("Everest Base Camp Guide"),
    category: "Travel",
    author: "Sarah Thompson",
    date: "2026-06-27",
    shortDescription:
      "Everything you need to know before starting the unforgettable Everest Base Camp trek.",
    content:
      "The Everest Base Camp trek is one of the world's most iconic hiking adventures. Every year, thousands of trekkers visit the Khumbu region to experience breathtaking mountain scenery and Sherpa culture.\n\nProper preparation, physical fitness, and acclimatization are essential for a safe and enjoyable journey. Choosing the right trekking season also plays a significant role in the overall experience.\n\nReaching Everest Base Camp is not only a physical achievement but also a memorable journey through one of the most beautiful mountain regions on Earth.",
    coverImage: everest,

    images: [
      {
        id: 1,
        title: "Everest Base Camp",
        slug: slugify("Everest Base Camp"),
        image: everestBaseCamp,
        description:
          "Trekkers arriving at the famous Everest Base Camp."
      },
      {
        id: 2,
        title: "Everest Sunrise",
        slug: slugify("Everest Sunrise"),
        image: everestSunrise,
        description:
          "Golden sunrise illuminating the Himalayan peaks."
      }
    ]
  },

  {
    id: 8,
    title: "Hidden Gems of Pokhara",
    slug: slugify("Hidden Gems of Pokhara"),
    category: "Travel",
    author: "Olivia Brown",
    date: "2026-06-24",
    shortDescription:
      "Explore peaceful places in Pokhara beyond the well-known tourist attractions.",
    content:
      "While Pokhara is famous for Phewa Lake, the city also offers many hidden attractions waiting to be explored. Quiet lakes, peaceful temples, waterfalls, and scenic viewpoints provide unforgettable experiences.\n\nVisitors who spend extra time exploring these lesser-known locations often discover a different side of Pokhara away from the crowds.\n\nWhether you're interested in photography, relaxation, or nature, these hidden gems make every visit to Pokhara even more rewarding.",
    coverImage: begnasLake,

    images: [
      {
        id: 1,
        title: "Devi's Fall",
        slug: slugify("Devi's Fall"),
        image: devisFall,
        description:
          "The famous Devi's Fall, one of Pokhara's most visited natural attractions."
      },
      {
        id: 2,
        title: "World Peace Pagoda",
        slug: slugify("World Peace Pagoda"),
        image: worldPeacePagoda,
        description:
          "The World Peace Pagoda offering panoramic views of Pokhara Valley."
      }
    ]
  },

    {
    id: 9,
    title: "Healthy Daily Habits",
    slug: slugify("Healthy Daily Habits"),
    category: "Lifestyle",
    author: "Sophia Miller",
    date: "2026-06-21",
    shortDescription:
      "Small daily habits can make a significant difference in your physical health, mental well-being, and productivity.",
    content:
      "Living a healthy lifestyle does not require drastic changes. Small habits like drinking enough water, getting quality sleep, exercising regularly, and maintaining a balanced diet contribute to long-term wellness.\n\nConsistency is more important than perfection. Building healthy routines gradually makes them easier to maintain while improving both physical and mental health.\n\nBy adopting simple daily habits, anyone can increase their energy levels, reduce stress, and enjoy a healthier life.",
    coverImage: healthyHabits,

    images: [
      {
        id: 1,
        title: "Morning Run",
        slug: slugify("Morning Run"),
        image: morningRun,
        description:
          "Starting the day with a refreshing morning run."
      },
      {
        id: 2,
        title: "Healthy Breakfast",
        slug: slugify("Healthy Breakfast"),
        image: healthyBreakfast,
        description:
          "A nutritious breakfast to begin the day with energy."
      }
    ]
  },

  {
    id: 10,
    title: "Benefits of Meditation",
    slug: slugify("Benefits of Meditation"),
    category: "Lifestyle",
    author: "James Wilson",
    date: "2026-06-18",
    shortDescription:
      "Meditation helps reduce stress, improve focus, and promote emotional well-being through regular mindfulness practice.",
    content:
      "Meditation is a simple practice that encourages mindfulness and relaxation. Even a few minutes each day can help reduce stress, improve concentration, and create a sense of inner peace.\n\nMany people use meditation to improve emotional health, manage anxiety, and increase self-awareness. It requires no special equipment and can be practiced almost anywhere.\n\nMaking meditation part of your daily routine is an excellent step toward achieving a healthier and more balanced lifestyle.",
    coverImage: meditation,

    images: [
      {
        id: 1,
        title: "Outdoor Yoga",
        slug: slugify("Outdoor Yoga"),
        image: outdoorYoga,
        description:
          "Practicing yoga outdoors in a peaceful natural environment."
      },
      {
        id: 2,
        title: "Peaceful Nature",
        slug: slugify("Peaceful Nature"),
        image: peacefulNature,
        description:
          "A calm natural setting ideal for meditation and relaxation."
      }
    ]
  },

  {
    id: 11,
    title: "Creating a Productive Workspace",
    slug: slugify("Creating a Productive Workspace"),
    category: "Lifestyle",
    author: "Emma Davis",
    date: "2026-06-15",
    shortDescription:
      "A clean and organized workspace helps improve concentration, creativity, and overall productivity.",
    content:
      "Whether working from home or in an office, your environment has a significant impact on productivity. A tidy workspace reduces distractions and creates a more focused atmosphere.\n\nSimple improvements such as good lighting, ergonomic furniture, proper cable management, and organized storage can make daily work more comfortable and efficient.\n\nCreating a workspace that supports your goals encourages better performance and makes work more enjoyable.",
    coverImage: workspace,

    images: [
      {
        id: 1,
        title: "Desk Setup",
        slug: slugify("Desk Setup"),
        image: deskSetup,
        description:
          "A modern minimalist desk setup designed for productivity."
      },
      {
        id: 2,
        title: "Laptop Office",
        slug: slugify("Laptop Office"),
        image: Office,
        description:
          "A clean workspace with a laptop and comfortable office environment."
      }
    ]
  },

  {
    id: 12,
    title: "Healthy Eating for Busy Professionals",
    slug: slugify("Healthy Eating for Busy Professionals"),
    category: "Lifestyle",
    author: "Michael Anderson",
    date: "2026-06-12",
    shortDescription:
      "Learn practical ways to maintain healthy eating habits even with a busy schedule.",
    content:
      "Busy schedules often lead people to skip meals or rely on fast food. Planning meals in advance and choosing nutritious ingredients can make healthy eating much easier.\n\nSimple meals prepared with fresh vegetables, fruits, lean protein, and whole grains provide the energy needed to stay productive throughout the day.\n\nHealthy eating is not about strict dieting—it's about making balanced food choices that support long-term health and well-being.",
    coverImage: healthyFood,

    images: [
      {
        id: 1,
        title: "Fresh Salad",
        slug: slugify("Fresh Salad"),
        image: freshSalad,
        description:
          "A colorful salad prepared with fresh vegetables."
      },
      {
        id: 2,
        title: "Fruit Bowl",
        slug: slugify("Fruit Bowl"),
        image: fruitBowl,
        description:
          "A bowl of fresh fruits packed with vitamins and nutrients."
      }
    ]
  }
];