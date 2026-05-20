import React from 'react'
import Card from './components/Card.jsx'


const App = () => {
  const arr =[
  {
    id: 1,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    username: "JohnDoe_Dev",
    job: "Frontend Developer",
    tag1: "React",
    tag2: "Tailwind CSS",
    rating: 4.9,
    earned: "$40k+",
    rate: "$65/hr"
  },
  {
    id: 2,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    username: "Sarah_ProdMgmt",
    job: "Product Manager",
    tag1: "Agile",
    tag2: "Product Strategy",
    rating: 4.8,
    earned: "$100k+",
    rate: "$95/hr"
  },
  {
    id: 3,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    username: "AlexUX_UI",
    job: "UI/UX Designer",
    tag1: "Figma",
    tag2: "Wireframing",
    rating: 4.7,
    earned: "$25k+",
    rate: "$50/hr"
  },
  {
    id: 4,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    username: "Elena_Data",
    job: "Data Scientist",
    tag1: "Python",
    tag2: "Machine Learning",
    rating: 5.0,
    earned: "$60k+",
    rate: "$85/hr"
  },
  {
    id: 5,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    username: "Marcus_Backend",
    job: "Backend Developer",
    tag1: "Node.js",
    tag2: "PostgreSQL",
    rating: 4.6,
    earned: "$15k+",
    rate: "$60/hr"
  },
  {
    id: 6,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    username: "Emily_Growth",
    job: "Growth Marketer",
    tag1: "SEO",
    tag2: "Google Analytics",
    rating: 4.9,
    earned: "$35k+",
    rate: "$55/hr"
  },
  {
    id: 7,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    username: "David_Mobile",
    job: "Mobile App Developer",
    tag1: "Flutter",
    tag2: "Dart",
    rating: 4.7,
    earned: "$50k+",
    rate: "$75/hr"
  },
  {
    id: 8,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    username: "Sophia_Brand",
    job: "Brand Designer",
    tag1: "Adobe Illustrator",
    tag2: "Typography",
    rating: 4.8,
    earned: "$20k+",
    rate: "$45/hr"
  },
  {
    id: 9,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    username: "James_DevOps",
    job: "DevOps Engineer",
    tag1: "Docker",
    tag2: "AWS",
    rating: 4.9,
    earned: "$80k+",
    rate: "$90/hr"
  },
  {
    id: 10,
    userProfilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia",
    username: "Olivia_Writer",
    job: "Technical Writer",
    tag1: "API Documentation",
    tag2: "Copywriting",
    rating: 5.0,
    earned: "$12k+",
    rate: "$40/hr"
  }
];

  console.log(arr);


  return (
    <>

      <div className="main">

        {arr.map(function (item) {
          return <Card profilepicture={item.userProfilePicture} user={item.username} job={item.job} tag1={item.tag1} tag2={item.tag2} rating={item.rating} earned={item.earned} rate={item.rate} />
        })}
        
      </div>
    </>

  )
}

export default App
