// the  main use of thi sproject to  learn hoew the backend data is shown on frontend and how to use the data in frontend and show it in a card format

const users = [
  {
    fullName: "Aarav Sharma",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    description: "Passionate software developer specializing in full-stack web applications and scalable systems.",
    profession: "Software Engineer",
    tags: ["JavaScript", "React", "Node.js", "Full Stack"]
  },
  {
    fullName: "Priya Verma",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    description: "Creative UI/UX designer focused on crafting intuitive and engaging user experiences.",
    profession: "UI/UX Designer",
    tags: ["Figma", "User Research", "Prototyping", "Design Systems"]
  },
  {
    fullName: "Rohan Mehta",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    description: "Data analyst with expertise in data visualization and statistical modeling.",
    profession: "Data Analyst",
    tags: ["Python", "SQL", "Power BI", "Data Visualization"]
  },
  {
    fullName: "Neha Kapoor",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    description: "Digital marketer experienced in SEO, content strategy, and social media campaigns.",
    profession: "Digital Marketer",
    tags: ["SEO", "Content Marketing", "Social Media", "Branding"]
  },
  {
    fullName: "Kunal Singh",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    description: "Entrepreneur and startup enthusiast focused on building innovative tech solutions.",
    profession: "Startup Founder",
    tags: ["Startups", "Leadership", "Innovation", "Business Strategy"]
  }
];

var sum = '';
users.forEach(function(a){
    
    sum = sum + `<div class="card">
            <img src="${a.img}" alt="">
            <h3>${a.fullName}</h3>
            <h4>${a.profession}</h4>
            <p>${a.description} <div class=""></div></p>
        </div>`
})

var main = document.querySelector('main')
main.innerHTML = sum