import { Card, CardContent } from "@/components/ui/card"
import portfolioData from "@/data/portfolio-data"

export function About() {
  const { aboutMe } = portfolioData

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-balance">About Me</h2>
        <Card>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <img
                  src={aboutMe.profileImage || "/placeholder.svg"}
                  alt={aboutMe.name}
                  className="w-full max-w-sm mx-auto rounded-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">{aboutMe.name}</h3>
                <p className="text-lg text-muted-foreground mb-4">{aboutMe.role}</p>
                <p className="text-muted-foreground leading-relaxed text-pretty">{aboutMe.bio}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
