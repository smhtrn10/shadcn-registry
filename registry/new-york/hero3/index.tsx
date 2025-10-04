import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Play, Star, Users, CheckCircle } from "lucide-react"
import { useState } from "react"


export function Hero3() {
  const [isHovered, setIsHovered] = useState(false);

  const stats = [
    { value: "10K+", label: "Developers" },
    { value: "99.9%", label: "Uptime" },
    { value: "1M+", label: "Projects" },
  ];

  const features = [
    "No credit card required",
    "Free forever plan",
    "Enterprise security",
    "24/7 support",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-primary/10 py-20">
      {/* Enhanced decorative background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient overlay for more vibrant colors */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--primary)/0.1)_0%,hsl(var(--secondary)/0.2)_50%,hsl(var(--primary)/0.1)_100%)]"></div>
        
        {/* Decorative blurred circles with more vibrant colors */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[hsl(var(--primary)/0.15)] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-[hsl(var(--secondary)/0.2)] rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Sol taraf - Content */}
          <div className="flex flex-col space-y-8">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-5 py-2 bg-secondary/50 backdrop-blur-sm rounded-full border text-sm font-medium w-fit transition-all duration-300 hover:scale-105 hover:shadow-md"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Star
                className={`h-4 w-4 transition-transform duration-300 ${
                  isHovered ? "rotate-12 text-primary drop-shadow-md" : ""
                }`}
              />
              <span>Trusted by 10,000+ developers</span>
            </div>

            {/* Başlık ve açıklama */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Build <span className="text-primary">modern</span> interfaces
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                10x faster
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A complete design system with production-ready components. Build
              beautiful, accessible interfaces without reinventing the wheel.
            </p>

            {/* Feature list */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Butonlar */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="px-8 py-6 text-base rounded-lg transition-colors duration-300 hover:bg-black hover:text-white hover:shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base rounded-lg transition-colors duration-300 hover:bg-black hover:text-white hover:shadow-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sağ taraf - Image/Visual area */}
          <div className="relative">
            <Card className="border-0 shadow-2xl bg-background/70 backdrop-blur-sm overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                    <Play className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Product Preview</h3>
                  <p className="text-muted-foreground">See how it works in action</p>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Team Collaboration</h4>
                      <p className="text-sm text-muted-foreground">Work together seamlessly</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Premium Features</h4>
                      <p className="text-sm text-muted-foreground">Access advanced tools</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Floating card */}
            <Card className="absolute -bottom-6 -left-6 border-0 shadow-xl bg-background/80 backdrop-blur-sm w-3/4">
              <CardHeader className="p-4">
                <CardTitle className="text-sm flex items-center gap-2">
                  <div className="p-1 bg-green-500 rounded-full"></div>
                  Live demo available
                </CardTitle>
                <CardDescription className="text-xs">
                  Join 100+ developers online now
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero3;