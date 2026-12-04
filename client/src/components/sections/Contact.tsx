import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createMailtoLink } from "@/lib/contact";

import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowRight, Copy } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().trim().max(100).min(2, "Name must be at least 2 characters"),
  email: z.string().trim().max(254).email("Please enter a valid email address"),
  subject: z.string().trim().max(200).min(5, "Subject must be at least 5 characters"),
  message: z.string().trim().max(4000).min(10, "Message must be at least 10 characters")
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const { ref, controls } = useScrollAnimation();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const isPending = false;
  const onSubmit = (data: ContactFormValues) => {
    window.location.href = createMailtoLink(data);
    toast({title: "Email draft opened",description: "Review and send it in your email app. Your entries stay here."});
  };
  const copyToClipboard = async (text: string) => {
    try { await navigator.clipboard.writeText(text);setCopied(true);toast({title:"Email copied"});setTimeout(()=>setCopied(false),2000); }
    catch { toast({title:"Copy unavailable",description:"Select the email address above to copy it.",variant:"destructive"}); }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-primary rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-secondary rounded-full opacity-5 blur-3xl"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16" ref={ref}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ duration: 0.5 }}
          >
            Get In <span className="text-gradient-primary">Touch</span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"
            initial={{ opacity: 0, width: 0 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.2 }}
          ></motion.div>
          <motion.p
            className="mt-4 max-w-xl mx-auto text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Have a project in mind or want to discuss a collaboration? I'd love to hear from you!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={controls}
            transition={{ duration: 0.6, delay: 0.1 }}
            ref={ref}
          >
            <Card className="glass p-8 rounded-xl h-full hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6 text-gradient-primary">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">Email</h4>
                      <a className="text-muted-foreground break-all" href="mailto:dwivedishivam828734@gmail.com">dwivedishivam828734@gmail.com</a>
                      <button
                        className="text-primary text-sm hover:text-secondary transition-colors mt-1 flex items-center gap-1"
                        onClick={() => copyToClipboard("dwivedishivam828734@gmail.com")}
                      >
                        <Copy size={14} />
                        {copied ? "Copied!" : "Copy to clipboard"}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <Linkedin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">LinkedIn</h4>
                      <p className="text-muted-foreground">linkedin.com/in/shivamdwivedi</p>
                      <a
                        href="https://www.linkedin.com/in/shivamdwivedi0" aria-label="LinkedIn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:text-secondary transition-colors mt-1"
                      >
                        Connect with me
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Github className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-1">GitHub</h4>
                      <p className="text-muted-foreground">github.com/shivamdwivedi</p>
                      <a
                        href="https://github.com/Antagonist01" aria-label="GitHub"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:text-secondary transition-colors mt-1"
                      >
                        Check my repositories
                      </a>
                    </div>
                  </div>
                </div>


              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={controls}
            transition={{ duration: 0.6, delay: 0.1 }}
            ref={ref}
          >
            <Card className="glass p-8 rounded-xl h-full hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold mb-6 text-gradient-secondary">Send Me a Message</h3>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Your email address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="What is this regarding?" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Your message here..."
                              rows={5}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full py-6 bg-gradient-primary hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      disabled={isPending}
                    >
                      {isPending ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Open email draft</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </Button>
                  <p className="text-sm text-muted-foreground">Opens your email app for review. Nothing is sent here.</p></form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
