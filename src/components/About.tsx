import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const skills = [
    "React", "TypeScript", "Node.js", "Python", "PostgreSQL", 
    "MongoDB", "AWS", "Docker", "Tailwind CSS", "Next.js",
    "GraphQL", "REST APIs", "Git", "Figma", "Adobe Creative Suite"
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            About Me
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Passionate developer with 5+ years of experience building scalable web applications 
            and creating intuitive user experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Info */}
          <Card className="card-glass border-border/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-gradient">My Journey</h3>
              <div className="space-y-4 text-foreground/90">
                <p>
                  I'm a full-stack developer based in San Francisco, specializing in creating 
                  digital experiences that combine beautiful design with powerful functionality.
                </p>
                <p>
                  My expertise spans across modern web technologies, from React and TypeScript 
                  on the frontend to Node.js and Python on the backend. I'm passionate about 
                  writing clean, maintainable code and building applications that users love.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing 
                  to open source projects, or sharing knowledge with the developer community.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="card-glass border-border/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-gradient">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-smooth"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
              
              <div className="mt-8 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Frontend Development</span>
                    <span>95%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Backend Development</span>
                    <span>90%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>UI/UX Design</span>
                    <span>85%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;