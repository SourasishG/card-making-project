import React from 'react'
import Card from './components/card'

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://w7.pngwing.com/pngs/887/918/png-transparent-brand-brands-google-logo-logos-logos-brands-icon.png",
      company: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/028/339/965/original/microsoft-icon-logo-symbol-free-png.png",
      company: "Microsoft",
      datePosted: "2 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part-Time",
      tag2: "Senior Level",
      pay: "$55/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      company: "Amazon",
      datePosted: "5 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Part-Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG4.png",
      company: "Meta",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Full-Time",
      tag2: "Mid Level",
      pay: "$50/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://applescoop.org/image/story/76316045115487008-10311484136811093.jpeg",
      company: "Apple",
      datePosted: "3 days ago",
      post: "Software Engineer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "$65/hr",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
      company: "Netflix",
      datePosted: "10 days ago",
      post: "Backend Developer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://images.hdqwalls.com/download/nvidia-brand-logo-2-2932x2932.jpg",
      company: "NVIDIA",
      datePosted: "2 days ago",
      post: "AI Engineer",
      tag1: "Full-Time",
      tag2: "Mid Level",
      pay: "$80/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logodownload.org/wp-content/uploads/2017/04/adobe-logo-0.png",
      company: "Adobe",
      datePosted: "3 weeks ago",
      post: "Product Designer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "$58/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.5ghidMJV9MiyatcrVV-OMgHaHa?pid=Api&P=0&h=180",
      company: "Oracle",
      datePosted: "4 days ago",
      post: "Cloud Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$62/hr",
      location: "Kolkata, India"
    },
    {
      brandLogo: "https://logodix.com/logo/2209640.jpg",
      company: "OpenAI",
      datePosted: "6 days ago",
      post: "AI Research Engineer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "San Francisco, USA"
    }
  ];
  console.log(jobOpenings)
  return (
    <div className='parent'>
      {jobOpenings.map(function (elem,index) {
        return <Card key={index} brandLogo={elem.brandLogo} company={elem.company} post={elem.post} datePosted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2}
          pay={elem.pay} location={elem.location} />
      })}
    </div>
  )
}
export default App
