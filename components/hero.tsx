import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import portfolioData from "@/data/portfolio-data"

export function Hero() {
  const { aboutMe, contact } = portfolioData

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <img
            src={aboutMe.profileImage || "/placeholder.svg"}
            alt={aboutMe.name}
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-primary/20"
          />
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-4 text-balance">{aboutMe.name}</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6 text-balance">{aboutMe.role}</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">{aboutMe.bio}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" asChild>
            <a href="#contact">Let's Work Together</a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="#projects">View My Work</a>
          </Button>
        </div>

        <div className="flex justify-center space-x-6 mb-12">
          <a href={contact.github} className="text-muted-foreground hover:text-foreground transition-colors">
            <Github className="h-6 w-6" />
          </a>
          <a href={contact.linkedin} className="text-muted-foreground hover:text-foreground transition-colors">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href={`mailto:${contact.email}`} className="text-muted-foreground hover:text-foreground transition-colors">
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
