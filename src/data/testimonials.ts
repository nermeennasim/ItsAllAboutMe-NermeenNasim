// Testimonials: real LinkedIn recommendations, copied word for word.
// Source: linkedin.com/in/n-nasim → Recommendations (all set to "All LinkedIn members").
// `pull` must be a sentence taken exactly from `quote`; it is shown large, with the full text one click away.
// `featured: true` puts a recommendation in the top grid; the rest are listed below it.
// To add one: copy an entry, paste their words unchanged, and set the date LinkedIn shows.
// Photos are optional: put the file in public/testimonials/ and set `photo`.

export interface Testimonial {
	name: string;
	role: string;
	relation: string;
	date: string;
	pull: string;
	quote: string;
	featured?: boolean;
	photo?: string;
}

export const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/n-nasim/details/recommendations/";

export const testimonials: Testimonial[] = [
	{
		name: "Niki Weiss",
		role: "Digital Thanatologist · ENDevo",
		relation: "Managed Nermeen directly",
		date: "Jun 2026",
		featured: true,
		pull: "Nermeen is the technical lead early-stage founders pray for.",
		quote: `Nermeen is the technical lead early-stage founders pray for.

Since January 2026 she has been architecting my company, ENDevo's SaaS platform from the ground up.
Privacy-first. Multi-tenant. Enterprise-ready. Bootstrap budget, zero corners cut. That combination is rare.

What separates her is not just technical depth. It is how she communicates. Nermeen stays close to the problem, flips it, interrogates it, and does not surface until she has something that works. In a space as sensitive as legacy readiness and digital continuity, that discipline is everything.

She translates founder vision into scalable architecture without losing either. When the roadmap shifts, she adjusts without drama. When constraints are real, she builds smarter instead of cheaper.

I highly recommend Nermeen for her quality of work and commitment to ethical business practices. The foundation she is building today is the reason ENDevo's future is possible.`,
	},
	{
		name: "Bracken Benavidez",
		role: "Director of Engineering, Fabric",
		relation: "Managed Nermeen directly at Xytech Systems",
		date: "Dec 2024",
		featured: true,
		pull: "Her ability to quickly master this technology was instrumental in ensuring we delivered a viable product within the required timelines.",
		quote: `I had the pleasure of managing Nermeen during her time as a Software Engineer at Xytech Systems. She is a quick learner who consistently demonstrates an impressive ability to pick up new technologies and skills with ease. Her adaptability and eagerness to embrace challenges quickly made her an invaluable part of our team.

Nermeen is not only technically proficient but also an exceptional team player. She collaborates seamlessly with others, fostering a positive and productive work environment. Her approachable nature makes her a joy to work with, and her contributions consistently drive the success of the projects she's involved in.

One of Nermeen's standout achievements was her work on the new Visualizer, utilizing React Flow—a technology that was new to both her and the team. Her ability to quickly master this technology was instrumental in ensuring we delivered a viable product within the required timelines.

I'm confident that Nermeen's skills, work ethic, and dedication will continue to make a significant impact wherever her career takes her. I highly recommend her and look forward to seeing all the great things she will accomplish.`,
	},
	{
		name: "Martin Prosev",
		role: "Co-Founder, Book Cover Hub · former COO, Quantum OOH",
		relation: "Nermeen reported to him directly",
		date: "Nov 2024",
		featured: true,
		pull: "Her deep proficiency in AWS, Linux, React, and Node.js enabled her to contribute significantly to the development and launch of our systems and solutions.",
		quote: `As the COO of Quantum OOH at the time, I had the privilege of having Nermeen report directly to me during her tenure as Lead Developer. Nermeen brought exceptional technical expertise and a steadfast commitment to excellence that played a critical role in the success of our projects.

Her deep proficiency in AWS, Linux, React, and Node.js enabled her to contribute significantly to the development and launch of our systems and solutions. She consistently delivered high-quality work, solving complex technical challenges with efficiency and precision, often under tight deadlines.

Nermeen's dedication and technical acumen were vital in building robust, scalable platforms that aligned perfectly with our business objectives. Her ability to collaborate effectively with the team and deliver exceptional results made her an invaluable asset to the organization.

I wholeheartedly recommend Nermeen to any company seeking a talented and dependable developer. Her technical skills and commitment to success will undoubtedly make her a strong contributor to any team she joins.`,
	},
	{
		name: "Soyana Gurung",
		role: "MSBA Student, The George Washington University",
		relation: "Worked with Nermeen on the same team",
		date: "Feb 2026",
		featured: true,
		pull: "She has a rare ability to make complex concepts approachable and even enjoyable.",
		quote: `I've had the privilege of working with Nermeen, and I can confidently say she is an exceptional supervisor and mentor. Her technical expertise is incredibly strong, but what truly sets her apart is her willingness to teach and support those around her.

Throughout my journey, she has continuously guided me, introduced me to new skills, and helped me grow both technically and professionally. She has a rare ability to make complex concepts approachable and even enjoyable.

I'm grateful to learn from someone so knowledgeable, supportive, and genuinely invested in her team's growth.`,
	},
	{
		name: "Gina Fallon",
		role: "SpinSci",
		relation: "Worked with Nermeen at Xytech Systems, on a different team",
		date: "Jan 2025",
		pull: "Nermeen wants the best for her customers and I believe she is an asset to any development/engineering or customer facing technical role.",
		quote: `Positive! Focused! Growth-minded. I worked with Nermeen at Xytech Systems. Although we were not on the same team, every interaction I had with Nermeen was very pleasant and professional and I always appreciate a technical minded person interacting in such a positive manner. She was always up-beat and focused on the results of the project. I recognized that she is willing to go the extra mile, aiming for high-quality results. She was eager to grow and expand her skills and relationships within our organization. Nermeen wants the best for her customers and I believe she is an asset to any development/engineering or customer facing technical role.`,
	},
	{
		name: "Adeel Ahmed",
		role: "Sr. Platform and Software Architect · 5x Salesforce Certified",
		relation: "Worked with Nermeen on a different team",
		date: "Apr 2026",
		pull: "She consistently demonstrates exceptional problem-solving abilities and a deep understanding of complex technical challenges.",
		quote: `I highly recommend Nermeen for her outstanding IT consulting skills. She consistently demonstrates exceptional problem-solving abilities and a deep understanding of complex technical challenges. Her career progression is a testament to her dedication and continuous learning within the IT field. Nermeen's approach is always professional, ensuring clients receive effective and impactful solutions. I have no doubt she will continue to excel in delivering high-quality IT consultancy services.`,
	},
	{
		name: "Ehtesham Khan",
		role: "Security Architect · Quantum-Safe Security PhD Candidate",
		relation: "Worked with Nermeen on the same team",
		date: "Apr 2023",
		pull: "She demonstrated excellent communication skills and a talent for fostering collaboration among team members.",
		quote: `I worked with her in my early career. She demonstrated excellent communication skills and a talent for fostering collaboration among team members. They promoted the use of best practices and Agile methodologies, which resulted in a 70% improvement in estimation and development efficiency.`,
	},
	{
		name: "Fahad Muhammad",
		role: "Senior Data Engineer",
		relation: "Managed Nermeen directly",
		date: "Jan 2024",
		pull: "Nermeen is very diligent, smart and knowledgeable young professional software engineer with a growth mindset.",
		quote: `Nermeen is very diligent, smart and knowledgeable young professional software engineer with a growth mindset. I am sure she will be valuable asset whichever company she works for.`,
	},
	{
		name: "Muhammad Hasan Shahid",
		role: "Senior Software Engineer, Bayard Consulting",
		relation: "Classmate, bachelor's degree",
		date: "Dec 2021",
		pull: "She has the ability to be very precise and accurate about her design and implementation.",
		quote: `Nermeen is a very talented individual, and hardworking when it comes to working on projects. She has the ability to be very precise and accurate about her design and implementation. During our bachelor's degree, she achieved high grades and she has the potential to be a great engineer. I am sure she could be a fit for any team, and she can contribute with great quality and mindset.`,
	},
];
