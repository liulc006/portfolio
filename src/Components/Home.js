import React from "react";
import { Box, Typography, Divider } from "@mui/material";
import Tag from "./Tag";
import ProjectCard from "./ProjectCard";

const Home = () => {
    // Skills Info
    const otherSkills = ['JavaScript', 'TypeScript','Git','Python', 'AWS', 'RestAPI', 'Docker','NumPy', 'Pandas', 'ROS', 'Scikit-Learn', 'PyTorch', 'TensorFlow', 'HTML', 'CSS', 'AI Assisted Development'];
    const frontendSkills = ['React.JS', 'Next.JS', 'BootStrap', 'Material UI', 'Redux.JS',];
    const backendSkills = ['Node.JS', 'Express.JS', 'Flask', 'Alembic', 'PostgreSQL', 'MongoDB', 'Sequelize', 'Mongoose'];
    const language = ['Italian', 'Chinese (Mandarin)', 'English'];

    //Projects Info
    const projects = [
        {
            imgUrl:'/static/postcard-project.png',
            title:'Postcard Generator',
            tags:['TypeScript', 'Next.JS', 'Gemini API','OpenAI API'],
            description:'Postcard is a web app that lets users create and share personalized postcards with friends and loved ones. Users can upload their own photos, write custom messages, and even generate thoughtful text instantly using the built-in AI feature.',
            url:'https://postcard-s4co.onrender.com/',
            github:'https://github.com/liulc006/postcard'
        },    
        {
            imgUrl:'/static/Proximity.png',
            title:'Matrix Industries - Proximity',
            tags:['JavaScript', 'Python','React.JS', 'Flask','PostgreSQL'],
            description:'Proximity is a full stack IoT monitoring platform designed to visualize and manage real-time device data. IoT devices leverage AI and machine learning models to detect and categorize events, which are then securely transmitted to the cloud. The backend ingests, processes, and stores this data, making it available to a React-based dashboard for real-time monitoring and insights. The system is built using AWS, Flask, Python, JavaScript, React.js, and PostgreSQL.',
            url:'https://dashboard-staging.proximity.matrixindustries.com/org/52/map'
        },    
        {
            imgUrl:'/static/Perceptive.png',
            title:'Matrix Industries - Perceptive',
            tags:['JavaScript', 'Python','React.JS', 'Flask','PostgreSQL'],
            description:'Perceptive is a full stack health monitoring platform built to visualize and manage data from wearable IoT devices. The dashboard displays real-time user health metrics and device details, including heart rate, heartbeat patterns, calorie tracking, fall detection, and emergency notifications. The wearable device sends data packets to a backend ingestion system, which securely stores and exposes the data through product APIs. A custom API also enables third-party companies to integrate, analyze, and build services on top of user health data. The platform is built using AWS, Flask, Python, JavaScript, React.js, and PostgreSQL.',
            url:'https://api-dev.perceptive.matrixindustries.com/'
        },    
        {
            imgUrl:'/static/SWG.png',
            title:'Smile With Grace Dental Care',
            tags:['JavaScript', 'React.JS', 'Heroku'],
            description:'Smile With Grace Dental Care, located in Ridgefield Park, NJ, is a newly established dental clinic offering a range of services provided by experienced professionals from esteemed institutions. My role involved designing and developing their online presence to enhance communication with current and potential clients. The website facilitates contact through an email form or direct phone calls for customer inquiries.',
            // url: 'https://swg-dentalcare.onrender.com',
            url: 'https://www.smilewithgracedental.com/',
        },        
        {
            imgUrl:'/static/PetFoodie.png',
            title:'Pet Foodie - ECommerce',
            tags:['JavaScript', 'React.JS', 'PostgreSQL'],
            description:'Pet Foodie represents an E-Commerce initiative focused on retailing and evaluating pet food products. Employing PostgreSQL, Express.js, Node.js, and React.js, this project is meticulously crafted. It encompasses sophisticated features, including a secure login/registration system, OAuth integration with GitHub and Google GMAIL, and seamless payment processing through the Stripe API.',
            github:'https://github.com/liulc006/Pet-Foodie',
            // url:'https://pet-foddie-ecommerce.onrender.com'
        },        
        {
            imgUrl:'/static/Goji.png',
            title:'GOJI - Dog Walker Service',
            tags:['JavaScript', 'React.JS', 'MongoDB'],
            description:'Goji, a cutting-edge pet service web application, links pet owners with diverse service providers offering services like dog walking, grooming, and pet day care. Tailored for both pet owners and service providers, the platform features two portals—one for pet owners to find specific services and another for service providers to offer their services part-time or full-time. Developed with the PERN stack, the project includes a Google Maps API to display the general locations of various service providers.',
            // url: 'https://goji-dogwalker-project.onrender.com',
            github:'https://github.com/liulc006/goji-capstone'
        },
    ]

    //Projects Info
    const work = [
        {
            title:'Matrix Industries Inc',
            position:'Full-Stack Engineer',
            description:'At Matrix Industries, I work as a full-stack engineer responsible for designing, building, and maintaining core application features across the stack. I develop backend services and APIs, optimize database queries, and build intuitive frontend interfaces that improve the customer experience. I also handle deployment workflows, automate operational tasks, and ensure our systems remain reliable and performant. My role often involves troubleshooting production issues, improving system scalability, and collaborating closely with cross-functional teams to deliver solutions that support the company’s technical and business goals.',
            startTime: 'September 2024',
            endTime: null,
        },        
        {
            title:'Smile With Grace Dental Care',
            position:'Full-Stack Engineer',
            description:'During my freelance work, I was hired by small businesses to design and build custom web applications tailored to their specific needs. I worked end-to-end across the stack—gathering requirements, architecting the solution, implementing features, and deploying the final product. My projects often involved creating intuitive user interfaces, building efficient backend services, and setting up databases and hosting environments. I collaborated directly with clients, translating their ideas into functional, reliable software while ensuring the final product aligned with their workflows and business goals.',
            startTime: 'February 2023',
            endTime: 'August 2024',
        },         {
            title:'Chefman & ChefIQ',
            position:'Data Testing Engineer',
            description:'At Chefman, I worked as a Data Testing Engineer responsible for validating data quality, ensuring accuracy across datasets, and supporting the reliability of Chefman’s analytics and backend systems. I designed and executed test plans, built automated scripts in Python to streamline data verification, and used SQL to investigate data inconsistencies and troubleshoot issues. I collaborated closely with data engineers and software developers to identify root causes, improve data pipelines, and strengthen overall data integrity. My work helped ensure that internal teams had access to clean, trustworthy data for reporting and product decisions.',
            startTime: 'February 2021',
            endTime: 'November 2022',
        }, 
    ]

    return (
        <Box sx={{paddingTop:'6rem',display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'100%'}}>
            <Box sx={{minHeight:'50vh', width:'75%', display:'flex', flexDirection:{xs:'column-reverse', md:'row'}, justifyContent:'center', alignItems:'center'}}>
                <Box sx={{flex:'2',display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'start', height:'100%', paddingLeft:'1rem', margin:'1rem', textAlign:{xs:'center', md:'left'}}}>
                    <Typography variant="h1">Welcome! I'm Luca Liu</Typography>
                    <Typography variant="h2">Software Engineer</Typography>
                    <Typography variant="body">
                        I am a passionate software engineer driven by the joy of problem-solving and coding. 
                        My focus lies in the dynamic realm of web development, where I thrive on transforming ideas into functional and elegant applications. 
                    </Typography>
                </Box>
                <Box sx={{flex:'1', backgroundColor:'secondary.main', display:'flex', justifyContent:'center', alignItems:'center', aspectRatio:'1/1', borderRadius:'100%', margin:'1rem'}}>
                    <Box component="img" alt="Profile Picture" src="/static/profilepic.jpg" sx={{maxWidth:'90%', padding:'1rem',borderRadius:'100%', aspectRatio:'1/1', objectFit:'contain'}}/>
                </Box>
            </Box>

            {/* About Me */}
            <Box sx={{display:'flex', flexDirection:'column', width:'100%', backgroundColor:"secondary.lightDark", justifyContent:'center', alignItems:'center', paddingBottom:'1rem'}}>
                <Box sx={{display:'flex', flexDirection:'column',justifyContent:'center', alignItems:'center', paddingTop:'1rem', paddingBottom:'1rem'}}>
                    {/* aboutme anchor */}
                    <Typography id='aboutme' variant='h1'>About Me</Typography>
                    <Box sx={{height:'6px', width:'4rem', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                    {/* Intro for About Me */}
                    <Box sx={{width:'65%', display:'flex',flexDirection:'column', justifyContent:'center'}}>
                        <Typography variant='body' sx={{textAlign:'center', padding:'1rem 0 1rem 0'}}>
                            I am a <strong>Full-Stack Software Engineer</strong> with experience designing, developing, and deploying scalable web applications across both <strong>front-end and back-end systems</strong>. 
                            I enjoy building intuitive user interfaces, developing robust APIs, and creating reliable, maintainable software using modern technologies.
                        </Typography>
                        <Typography variant='body' sx={{textAlign:'center', padding:'0 0 1rem 0'}}>
                            My educational background in <strong>Mechanical Engineering</strong> strengthened my critical thinking and problem-solving skills, providing a strong analytical foundation that I apply daily when tackling complex technical challenges in software development.
                        </Typography>
                    </Box>
                </Box>
            </Box>
            
            {/* Work History */}
            <Box sx={{display:'flex', flexDirection:'column', width:'100%', justifyContent:'center', alignItems:'center', paddingBottom:'1rem'}}>
                <Box sx={{display:'flex', flexDirection:'column',justifyContent:'center', alignItems:'center', paddingTop:'1rem', paddingBottom:'1rem'}}>
                    <Typography id='work-history' variant='h1'>Work History</Typography>
                        <Box sx={{height:'6px', width:'4rem', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                        <Box sx={{width:'65%', display:'flex',flexDirection:'column', justifyContent:'center'}}>
                            <Typography variant='body' sx={{textAlign:'center', padding:'1rem 0 1rem 0'}}>
                                I currently work at <strong>Matrix Industries</strong> as a <strong>Full-Stack Engineer</strong>, where I design, build, and maintain core application features across the entire stack. 
                                My work includes developing backend services and APIs, optimizing database performance, and creating intuitive front-end interfaces that enhance the customer experience. 
                                I also manage deployment workflows, automate operational processes, and help ensure our systems remain reliable, scalable, and performant.
                            </Typography>
                        </Box>
                        <Box sx={{width:'65%', display:'flex',flexDirection:'column', justifyContent:'center'}}>
                            {/* Previous Job Cards*/}
                            {work.map((job, idx) => (
                                <Box
                                    key={`${job.title}-${idx}`}
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        border: 2,
                                        borderColor: 'secondary.main',
                                        borderRadius: 2,
                                        p: 2,
                                        m: '0.5rem 0',
                                        width: '100%',
                                        backgroundColor: 'secondary.lightDark',
                                        color: 'primary.main',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
                                    }}
                                >
                                    <Box sx={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:2}}>
                                        <Typography variant='h3'>{job.title}</Typography>
                                        <Typography variant='navButton' sx={{opacity:0.95}}>{job.position}</Typography>
                                    </Box>
                                    <Typography variant='body' sx={{marginTop:'.25rem', color:'text.secondary'}}>{job.startTime} - {job.endTime ? job.endTime : 'Present'}</Typography>
                                    <Divider sx={{my:1, borderColor:'secondary.main'}} />
                                    <Typography variant='body' sx={{whiteSpace:'pre-wrap'}}>{job.description}</Typography>
                                </Box>
                            ))}

                    </Box>
                </Box>
            </Box>

            {/* Education and Skills */}
            <Box sx={{display:'flex', flexDirection:'column', width:'100%', backgroundColor:"secondary.lightDark", justifyContent:'center', alignItems:'center', paddingBottom:'1rem', paddingTop:'1rem'}}>
                <Box sx={{display:'flex', flexDirection:{xs:'column',md:'row'}, justifyContent:'center', alignItems:'start', width:'75%'}}>
                    {/* Education */}
                    <Box sx={{width:'100%', display:'flex', flexDirection:'column'}}>
                        <Typography variant='h2'>Education</Typography>
                        <Box sx={{display:'flex', flexDirection:'column', margin:'1rem'}}>
                            <Typography variant='body' fontWeight='600'>Columbia University in the City of New York</Typography>
                            <Typography variant='body'>Master of Science - Mechanical Engineering</Typography>
                            <Typography variant='body'>Concentration in Robotics and Control</Typography>
                            <Typography variant='body'>December 2020</Typography>
                        </Box>
                        <Box sx={{display:'flex', flexDirection:'column', margin:'1rem'}}>
                            <Typography variant='body' fontWeight='600'>Boston University</Typography>
                            <Typography variant='body'>Bachelor of Science - Mechanical Engineering</Typography>
                            <Typography variant='body'>May 2019</Typography>
                        </Box>
                        <Box sx={{display:'flex', flexDirection:'column', margin:'1rem'}}>
                            <Typography variant='body' fontWeight='600'>Fullstack Academy</Typography>
                            <Typography variant='body'>Certificate - Software Development Engineering</Typography>
                            <Typography variant='body'>December 2022</Typography>
                        </Box>
                    </Box>
                    {/* Skills */}
                    <Box sx={{width:'100%', borderLeft:{xs:'0px',md:'1px solid gray'}, paddingLeft:{xs:'0',md:'1rem'}}}>
                        {/* skills anchor */}
                        <Typography id='skills'variant='h2'>Skill</Typography>
                        <Box sx={{paddingLeft:'1rem', marginTop:'1rem'}}>
                            {/* Front End */}
                            <Box sx={{display:'flex', flexDirection:'column'}}>
                                <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'min-content', whiteSpace:'nowrap'}}>
                                    <Typography variant="h3">Front End</Typography>
                                    <Box sx={{height:'6px', width:'50%', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                                </Box>
                                <Box sx={{display:'flex', flexDirection:'row', flexWrap:'wrap'}}>
                                    {frontendSkills.map( ele => <Tag key={ele} name={ele}/>)}
                                </Box>
                            </Box>
                            {/* Back End */}
                            <Box sx={{display:'flex', flexDirection:'column'}}>
                                <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'min-content', whiteSpace:'nowrap'}}>
                                    <Typography variant="h3">Back End</Typography>
                                    <Box sx={{height:'6px', width:'50%', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                                </Box>
                                <Box sx={{display:'flex', flexDirection:'row', flexWrap:'wrap'}}>
                                    {backendSkills.map( ele => <Tag key={ele} name={ele}/>)}
                                </Box>
                            </Box>
                            {/* Others */}
                            <Box sx={{display:'flex', flexDirection:'column'}}>
                                <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width:'min-content', whiteSpace:'nowrap'}}>
                                    <Typography variant="h3">Other</Typography>
                                    <Box sx={{height:'6px', width:'50%', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                                </Box>
                                <Box sx={{display:'flex', flexDirection:'row', flexWrap:'wrap'}}>
                                    {otherSkills.map( ele => <Tag key={ele} name={ele}/>)}
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Projects */}
            <Box sx={{display:'flex', flexDirection:'column', width:'100%', justifyContent:'center', alignItems:'center', paddingBottom:'1rem'}}>
                <Box sx={{display:'flex', flexDirection:'column',justifyContent:'center', alignItems:'center', paddingTop:'1rem', paddingBottom:'1rem'}}>
                    {/* projects anchor */}
                    <Typography id='projects' variant='h1'>Projects</Typography>
                    <Box sx={{height:'6px', width:'4rem', backgroundColor:'secondary.main', borderRadius:'5px'}}/>
                    {/* Intro for Projects */}
                    <Box sx={{width:'65%', display:'flex', justifyContent:'center'}}>
                        <Typography variant='body' sx={{textAlign:'center', padding:'1rem 0 1rem 0'}}>
                            In this segment, I present a selection of both personal and client projects that have been undertaken. 
                            The purpose is to highlight and demonstrate my proficiency in design and programming, showcasing acquired skills and knowledge in these areas.
                        </Typography>
                    </Box>
                </Box>
                {/* Project List Grid */}
                <Box sx={{width:{xs:'70%',md:'80%'}, display:'flex', flexDirection:'column', flexWrap:'wrap', justifyContent:'center', alignItems:'center'}}>
                    { projects.map( ele => {
                        return (
                            <ProjectCard key={ele.title}
                                imgUrl={ele.imgUrl}
                                title={ele.title}
                                tags={ele.tags}
                                description={ele.description}
                                url={ele.url}
                                github={ele.github}
                            />
                        );
                    })}
                </Box>
            </Box>        
        </Box>
    );
};

export default Home;