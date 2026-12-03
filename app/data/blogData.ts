
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  coverImage?: string; 
  images?: {
    url: string;
    caption?: string;
    alt?: string;
  }[];
  author: {
    name: string;
    role: string;
    image: string;
    bio: string;
  };
  category: string;
  tags: string[];
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "my-cybersecurity-journey-with-cisco",
    title: "My Cybersecurity Journey with Cisco",
    date: "February 15, 2024",
    readTime: "6 min read",
    excerpt: "I recently completed the Cisco Cybersecurity Fundamentals course — a major step in understanding how to protect systems and data in our connected world.",
    coverImage: "/images/scc.jpg", 
    images: [
      {
        url: "/images/scc.jpeg",
        caption: "My Cisco Cybersecurity Fundamentals Certificate",
        alt: "Cisco Cybersecurity certificate"
      }
    ],
    content: `
# My Cybersecurity Journey with Cisco

I recently completed the Cisco Cybersecurity Fundamentals course — a major step in understanding how to protect systems and data in our connected world.

![Cisco Certificate](/images/cs.jpeg)
*My official Cisco certification*

## Why Cybersecurity Matters

In today's interconnected digital landscape, cybersecurity isn't just an IT concern—it's a business imperative. Every day, thousands of systems face potential threats, and understanding how to defend against these attacks has become essential knowledge for any serious developer.

## The Cisco Experience

The Cisco Cybersecurity Fundamentals course provided me with a comprehensive foundation in:
- Network security basics and protocols
- Threat identification and analysis
- Security operations center (SOC) fundamentals
- Incident response procedures
- Risk management frameworks

What I appreciated most was the hands-on approach. Through virtual labs and real-world scenarios, I could apply theoretical concepts immediately.

## Key Takeaways

- Security is layered: No single solution provides complete protection. Defense-in-depth is the only sustainable approach.
- Humans are both the weakest link and strongest asset: Training and awareness are just as important as technical controls.
- Compliance ≠ Security: Meeting regulatory requirements doesn't automatically mean you're secure.

## Next Steps

This certification is just the beginning. I'm now exploring:
- Advanced penetration testing methodologies
- Cloud security with AWS and Azure
- Security automation with Python

The journey of a thousand miles begins with a single step. For me, that step was Cisco.
    `,
    author: {
      name: "Confidence Chinecherem",
      role: "Software Developer & Cybersecurity Enthusiast",
      image: "/images/scc.jpg",
      bio: "Software Engineer | Cybersecurity Analyst | Tech Startup Founder |"
    },
    category: "Cybersecurity",
    tags: ["Cisco", "Cybersecurity", "Certification", "Learning"],
    featured: true
  },
  {
    id: "2",
    slug: "my-professional-foundation-journey",
    title: "My Professional Foundation Journey",
    date: "January 20, 2024",
    readTime: "5 min read",
    excerpt: "As a software engineer, I understand that technical skills are just one piece of the puzzle. To truly excel in this industry, you need a solid professional foundation.",
    coverImage: "/images/pf.png",
    images: [
      {
        url: "/images/pf1.jpeg",
        caption: "Collaborating with the development team",
        alt: "Team meeting and collaboration"
      }
    ],
    content: `
# My Professional Foundation Journey

As a software engineer, I understand that technical skills are just one piece of the puzzle. To truly excel in this industry, you need a solid professional foundation.

![~ confidence chinecherem ](/images/pf1.jpeg)

## Beyond the Code

When I started my career, I thought being a great engineer meant writing perfect code. I quickly learned that's only 50% of the equation. The other half involves:

- Communication: Explaining technical concepts to non-technical stakeholders
- Collaboration: Working effectively in cross-functional teams
- Project management: Understanding agile methodologies and delivery timelines
- Business acumen: Connecting technical decisions to business outcomes

## Building Habits That Stick

Professional growth doesn't happen overnight. It's the accumulation of small, consistent actions:

- . Daily learning:  Focused  study every morning
- . Code reviews: Not just reviewing, but learning from other people's  approaches
- . Documentation: Writing things down, even when it feels tedious
- . Mentorship: Both finding mentors and mentoring others

## The Mindset Shift

The biggest change in my journey was moving from "getting things done" to "solving problems effectively." This subtle shift changed how I approach challenges, collaborate with teammates, and deliver value.

## Continuous Improvement

Your professional foundation is never complete. It evolves as you grow, as the industry changes, and as your goals shift. Embrace the journey of continuous improvement.
    `,
    author: {
      name: "Confidence Chinecherem",
      role: "Software Developer",
      image: "/images/scc.jpg",
      bio: "Software Engineer | Cybersecurity Analyst | Tech Startup Founder |"
    },
    category: "Career Growth",
    tags: ["Professional Development", "Career", "Software Development"]
  },
  {
    id: "3",
    slug: "a-new-chapter",
    title: "A New Chapter",
    date: "December 10, 2023",
    readTime: "4 min read",
    excerpt: "For the past few years, I've been deeply immersed in software development, building web applications and digital solutions for businesses. Now I'm embracing change and new opportunities.",
    coverImage: "/images/nc1.jpg",
    content: `
# A New Chapter

For the past few years, I've been deeply immersed in software development, building web applications and digital solutions for businesses. It's been an incredible journey of growth, challenges, and discoveries.

## Reflecting on the Journey

Every project taught me something new. Every bug fixed, every feature shipped, every late-night debugging session—all of it shaped who I am as a developer today.

## What's Changing

I'm entering a new phase in my career. One where I'm not just building solutions, but also:
- Sharing knowledge through writing and speaking
- Mentoring junior developers
- Contributing to open source
- Exploring emerging technologies

## The Why Behind the Change

Growth isn't linear. Sometimes you need to step back, reassess, and choose a new direction. This isn't starting over—it's building on the foundation I've established while exploring new territories.

## Looking Ahead
![Confidence Chinecherem](/images/nc.jpg)
The future is exciting. There are new technologies to learn, new problems to solve, and new people to collaborate with. I'm ready for this next chapter, and I'm grateful for everyone who's been part of the journey so far.

Stay tuned for what's coming next.
    `,
    author: {
      name: "Confidence Chinecherem",
      role: "Software Developer",
      image: "/images/scc.jpg",
      bio: "Software Engineer | Cybersecurity Analyst | Tech Startup Founder |"
    },
    category: "Personal",
    tags: ["Career Change", "Growth", "Reflection"]
  },
  {
    id: "4",
    slug: "my-first-blog-post",
    title: "My First Blog Post",
    date: "November 5, 2023",
    readTime: "3 min read",
    excerpt: "They say the first step is always the hardest. For me, that first step wasn't coding—it was writing my first blog post and sharing my thoughts with the world.",
    coverImage: "/images/fb.jpeg",
    content: `
# My First Blog Post

They say the first step is always the hardest. For me, that first step wasn't coding—it was writing my first blog post.

## Why Start a Blog?

For years, I consumed content. I read tutorials, watched courses, studied documentation. But I never created. I never shared.

I realized that teaching is the best form of learning. When you explain concepts to others, you deepen your own understanding. You identify gaps in your knowledge. You grow.

## The Fear

What if nobody reads it? What if I make mistakes? What if I'm not good enough?

These questions haunted me. They kept me from starting for months. But then I remembered: every expert was once a beginner. Every writer started with imperfect sentences. Every creator faced the blank page and pushed through.

## Taking the Leap

So here I am, writing my first post. It's not perfect. It's not profound. But it's mine, and it's real.

## What to Expect

This blog will document my journey in tech—the successes, the failures, and everything in between. I'll share what I learn, projects I build, and insights I gain along the way.

Thank you for being here. Let's grow together.
    `,
    author: {
      name: "Confidence Chinecherem",
      role: "Software Developer",
      image: "/images/scc.jpg",
      bio: "Software Engineer | Cybersecurity Analyst | Tech Startup Founder |"
    },
    category: "Personal",
    tags: ["First Post", "Blogging", "Beginnings"]
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getAllBlogPosts = (): BlogPost[] => {
  return blogPosts.sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};