import React, { useState, useEffect, useRef } from 'react';
import './HomePageContent.css';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  FolderCheck,
  Users,
  Headphones,
  ArrowUpRight,
  Search,
  Target,
  Zap,
  CheckCircle,
  Rocket,
  ChevronRight,
  Lightbulb,
  Calendar,
  Code,
  Shield,
  TrendingUp,
  GitBranch,
  Users as UsersIcon,
  BarChart3,
  Clock,
  MessageSquare,
  Award,
  Star
} from "lucide-react";
import TeamDiscussion from "../assets/team.png";
import BoostCapacity from "../assets/boostcapacity.png";
import BusinessPlanning from "../assets/businessplaning.png";

// ================= COUNTER COMPONENT =================
const Counter = ({
  end,
  suffix,
  start,
}: {
  end: number;
  suffix: string;
  start: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const increment = end / 60;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <span className="stat-counter-value">
      {count}
      {suffix}
    </span>
  );
};

// ================= STAT COMPONENT =================
const Stat = ({
  icon,
  value,
  suffix,
  label,
  start,
}: {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) => {
  return (
    <div className="stat-item">
      <div className="stat-icon-wrapper">
        {icon}
      </div>
      <Counter end={value} suffix={suffix} start={start} />
      <p className="stat-label">{label}</p>
    </div>
  );
};

// ================= SERVICE CARD COMPONENT =================
const ServiceCard = ({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="service-card-large">
      <img
        src={image}
        alt={title}
        className="card-image-large"
      />
      <div className="card-content-large">
        <h4 className="card-title-large">{title}</h4>
        <p className="card-description-large">{description}</p>
      </div>
      <div className="card-arrow-large">
        <ArrowUpRight size={24} />
      </div>
    </div>
  );
};

// ================= ENHANCED PROCESS SECTION =================
const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  
  const processSteps = [
    {
      id: 1,
      title: "Discovery & Analysis",
      description: "We conduct in-depth research to understand your business objectives, target audience, and technical requirements through workshops and market analysis.",
      icon: <Search size={32} />,
      color: "#3B82F6",
      gradient: "linear-gradient(135deg, #3B82F6, #1D4ED8)",
      subSteps: ["Requirements Gathering", "Market Analysis", "Competitor Research", "Feasibility Study"]
    },
    {
      id: 2,
      title: "Planning & Strategy",
      description: "Our experts create a comprehensive roadmap with timelines, milestones, and resource allocation for successful project execution.",
      icon: <Target size={32} />,
      color: "#10B981",
      gradient: "linear-gradient(135deg, #10B981, #047857)",
      subSteps: ["Project Roadmap", "Resource Planning", "Risk Assessment", "Success Metrics"]
    },
    {
      id: 3,
      title: "Development & Execution",
      description: "Using agile methodologies, we build your solution with regular updates, sprints, and continuous quality checks.",
      icon: <Zap size={32} />,
      color: "#F59E0B",
      gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
      subSteps: ["Agile Development", "Sprint Cycles", "Code Review", "Version Control"]
    },
    {
      id: 4,
      title: "Testing & Quality",
      description: "Rigorous testing across all parameters followed by performance optimization and security audits.",
      icon: <CheckCircle size={32} />,
      color: "#8B5CF6",
      gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)",
      subSteps: ["QA Testing", "Performance Testing", "Security Audit", "User Acceptance"]
    },
    {
      id: 5,
      title: "Launch & Support",
      description: "Smooth deployment followed by continuous monitoring, maintenance, and optimization for peak performance.",
      icon: <Rocket size={32} />,
      color: "#EF4444",
      gradient: "linear-gradient(135deg, #EF4444, #DC2626)",
      subSteps: ["Deployment", "Monitoring", "Maintenance", "Optimization"]
    }
  ];

  return (
    <section style={{
      backgroundColor: '#0F172A',
      padding: '100px 20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.3), transparent)',
      }} />
      
      <div style={{
        position: 'absolute',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        top: '-300px',
        right: '-300px',
        borderRadius: '50%',
      }} />
      
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
        bottom: '-200px',
        left: '-200px',
        borderRadius: '50%',
      }} />

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            padding: '8px 20px',
            borderRadius: '50px',
            marginBottom: '20px',
          }}>
            <GitBranch size={18} color="#3B82F6" />
            <span style={{
              color: '#3B82F6',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}>
              Our Methodology
            </span>
          </div>
          
          <h2 style={{
            fontSize: '3.5rem',
            fontWeight: 800,
            color: 'white',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #ffffff, #60A5FA)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Our Proven Process
          </h2>
          
          <p style={{
            fontSize: '1.25rem',
            color: '#94A3B8',
            maxWidth: '700px',
            margin: '0 auto 40px',
            lineHeight: '1.7',
          }}>
            A transparent, collaborative approach that delivers exceptional results through every phase of your project.
            From concept to launch and beyond.
          </p>
          
          {/* Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '50px',
            marginTop: '40px',
            flexWrap: 'wrap',
          }}>
            {[
              { label: 'Project Success Rate', value: '98%', icon: <Award size={20} /> },
              { label: 'Client Satisfaction', value: '99%', icon: <Star size={20} /> },
              { label: 'On-Time Delivery', value: '96%', icon: <Clock size={20} /> },
              { label: 'Repeat Business', value: '85%', icon: <TrendingUp size={20} /> },
            ].map((stat, idx) => (
              <div key={idx} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#60A5FA',
                }}>
                  {stat.icon}
                  <span style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'white',
                  }}>{stat.value}</span>
                </div>
                <span style={{
                  color: '#94A3B8',
                  fontSize: '14px',
                  fontWeight: 500,
                }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps - Horizontal Timeline */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '60px',
          marginBottom: '80px',
        }}>
          {/* Timeline Connector */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            maxWidth: '1200px',
            position: 'relative',
            height: '2px',
            marginBottom: '40px',
          }}>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '0',
              right: '0',
              height: '2px',
              background: 'linear-gradient(90deg, #3B82F6, #10B981, #F59E0B, #8B5CF6, #EF4444)',
              transform: 'translateY(-50%)',
              opacity: 0.3,
            }} />
            
            {/* Timeline Dots */}
            {processSteps.map((step, index) => (
              <div key={step.id} style={{
                position: 'absolute',
                left: `${(index * 25) + 10}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
              }}>
                <div 
                  onClick={() => setActiveStep(step.id)}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: activeStep === step.id ? step.gradient : '#1E293B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: '3px solid #1E293B',
                    boxShadow: activeStep === step.id 
                      ? `0 0 0 4px ${step.color}40, 0 10px 20px rgba(0, 0, 0, 0.3)`
                      : '0 4px 6px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  <div style={{ color: 'white' }}>
                    {React.cloneElement(step.icon as React.ReactElement, { 
                      size: 24,
                      color: activeStep === step.id ? 'white' : '#94A3B8'
                    })}
                  </div>
                </div>
                <div style={{
                  position: 'absolute',
                  top: '60px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  whiteSpace: 'nowrap',
                  color: activeStep === step.id ? 'white' : '#64748B',
                  fontWeight: activeStep === step.id ? 600 : 500,
                  fontSize: '14px',
                  textAlign: 'center',
                }}>
                  Step {step.id}
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Content */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '50px',
            maxWidth: '1200px',
            width: '100%',
          }}>
            {/* Step Details */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.7)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '40px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '25px',
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '15px',
                  background: processSteps[activeStep - 1].gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{ color: 'white' }}>
                    {processSteps[activeStep - 1].icon}
                  </div>
                </div>
                <div>
                  <div style={{
                    color: processSteps[activeStep - 1].color,
                    fontSize: '14px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Phase {activeStep}
                  </div>
                  <h3 style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'white',
                    margin: '5px 0 0',
                  }}>
                    {processSteps[activeStep - 1].title}
                  </h3>
                </div>
              </div>
              
              <p style={{
                color: '#CBD5E1',
                fontSize: '1.1rem',
                lineHeight: '1.8',
                marginBottom: '30px',
              }}>
                {processSteps[activeStep - 1].description}
              </p>
              
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
              }}>
                <h4 style={{
                  color: 'white',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  marginBottom: '10px',
                }}>
                  Key Activities:
                </h4>
                {processSteps[activeStep - 1].subSteps.map((subStep, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 20px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '10px',
                    borderLeft: `4px solid ${processSteps[activeStep - 1].color}`,
                  }}>
                    <ChevronRight size={16} color={processSteps[activeStep - 1].color} />
                    <span style={{
                      color: '#E2E8F0',
                      fontSize: '15px',
                      fontWeight: 500,
                    }}>
                      {subStep}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Timeline */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}>
              {processSteps.map((step, index) => (
                <div 
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  style={{
                    backgroundColor: activeStep === step.id 
                      ? 'rgba(30, 41, 59, 0.9)' 
                      : 'rgba(30, 41, 59, 0.5)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '15px',
                    padding: '25px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: activeStep === step.id 
                      ? `2px solid ${step.color}` 
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    transform: activeStep === step.id ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: activeStep === step.id 
                      ? `0 10px 30px ${step.color}20` 
                      : 'none',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '6px',
                    height: '100%',
                    background: step.gradient,
                  }} />
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    marginLeft: '10px',
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: step.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <div style={{ color: 'white' }}>
                        {React.cloneElement(step.icon as React.ReactElement, { size: 20 })}
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '5px',
                      }}>
                        <h4 style={{
                          color: activeStep === step.id ? 'white' : '#E2E8F0',
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          margin: 0,
                        }}>
                          {step.title}
                        </h4>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: activeStep === step.id ? step.color : '#475569',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: '12px',
                          fontWeight: 700,
                        }}>
                          {step.id}
                        </div>
                      </div>
                      <p style={{
                        color: activeStep === step.id ? '#CBD5E1' : '#94A3B8',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        margin: 0,
                      }}>
                        {step.description.substring(0, 80)}...
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process Cards - 5 in a row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '20px',
          marginBottom: '80px',
        }}>
          {processSteps.map((step) => (
            <div 
              key={step.id}
              style={{
                backgroundColor: 'rgba(30, 41, 59, 0.7)',
                borderRadius: '16px',
                padding: '30px 25px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${step.color}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Step Number */}
              <div style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: step.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '14px',
                fontWeight: 700,
                boxShadow: `0 4px 12px ${step.color}40`,
              }}>
                {step.id}
              </div>
              
              {/* Icon */}
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '20px',
                background: step.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '25px',
                boxShadow: `0 10px 25px ${step.color}40`,
              }}>
                <div style={{ color: 'white' }}>
                  {step.icon}
                </div>
              </div>
              
              {/* Content */}
              <h3 style={{
                color: 'white',
                fontSize: '1.2rem',
                fontWeight: 700,
                marginBottom: '12px',
              }}>
                {step.title}
              </h3>
              
              <p style={{
                color: '#94A3B8',
                fontSize: '14px',
                lineHeight: '1.6',
                marginBottom: '20px',
                flex: 1,
              }}>
                {step.description.substring(0, 100)}...
              </p>
              
              {/* Sub Steps */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                width: '100%',
              }}>
                {step.subSteps.map((subStep, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    borderLeft: `3px solid ${step.color}`,
                  }}>
                    <ChevronRight size={12} color={step.color} />
                    <span style={{
                      color: '#E2E8F0',
                      fontSize: '12px',
                      fontWeight: 500,
                      textAlign: 'left',
                      flex: 1,
                    }}>
                      {subStep}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderRadius: '20px',
          padding: '50px',
          textAlign: 'center',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            marginBottom: '20px',
          }}>
            <MessageSquare size={28} color="#3B82F6" />
            <h3 style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: 'white',
              margin: 0,
            }}>
              Ready to Start Your Project?
            </h3>
          </div>
          
          <p style={{
            color: '#CBD5E1',
            fontSize: '1.1rem',
            maxWidth: '700px',
            margin: '0 auto 30px',
            lineHeight: '1.7',
          }}>
            Our proven process ensures your project's success. Let's discuss how we can help you achieve your goals.
          </p>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
          }}>
            <button style={{
              backgroundColor: '#3B82F6',
              color: 'white',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '50px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2563EB';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3B82F6';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <Calendar size={20} />
              Schedule a Consultation
            </button>
            
            <button style={{
              backgroundColor: 'transparent',
              color: '#3B82F6',
              border: '2px solid #3B82F6',
              padding: '16px 32px',
              borderRadius: '50px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <Lightbulb size={20} />
              View Case Studies
            </button>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '15px',
            marginTop: '40px',
            paddingTop: '30px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#94A3B8',
              fontSize: '14px',
            }}>
              <BarChart3 size={16} />
              <span>Transparent Process</span>
            </div>
            <div style={{ color: '#475569' }}>•</div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#94A3B8',
              fontSize: '14px',
            }}>
              <GitBranch size={16} />
              <span>Agile Methodology</span>
            </div>
            <div style={{ color: '#475569' }}>•</div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#94A3B8',
              fontSize: '14px',
            }}>
              <Award size={16} />
              <span>Exceptional Results</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= MAIN HOMEPAGE CONTENT =================
const HomePageContent: React.FC = () => {
  const navigate = useNavigate();
  
  // Auto-changing text states
  const services = ['E-Commerce Development', 'Digital Marketing', 'Web Design', 'UI/UX', 'Data Services', 'App Development', 'Security'];
  const [currentService, setCurrentService] = useState(0);
  
  // Auto-changing background images
  const heroImages = [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80',
    'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80'
  ];
  const [currentImage, setCurrentImage] = useState(0);
  
  // Stats animation state
  const [startCount, setStartCount] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Auto-change text every 3 seconds
  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(textInterval);
  }, []);

  // Auto-change background every 5 seconds
  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(imageInterval);
  }, []);

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  const handleServiceClick = (serviceName: string) => {
    console.log(`Opening ${serviceName} page`);
    // In real app: navigate to service page
    alert(`Opening ${serviceName} page...`);
  };

  return (
    <div className="App">
      {/* HERO SECTION - SKYBLUE OVERLAY */}
      <section 
        id="home"
        className="hero-section" 
        style={{
          backgroundImage: `linear-gradient(rgba(87, 181, 255, 0.8), rgba(0, 140, 255, 0.85)), url(${heroImages[currentImage]})`
        }}
      >
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Technology & Digital Solutions That Power Business Growth
            </h1>
            <h2 className="hero-services-text">
              We Professional in{" "}
              <span className="changing-text">{services[currentService]}</span>
              {" "}Services
            </h2>
            <p className="hero-subtitle">
              Luvetha Tech Solutions Private Limited helps businesses design better experiences, 
              build powerful applications, market smarter, and stay secure with end-to-end technology solutions.
            </p>
            
            <div className="hero-buttons">
              <a href="/contact" className="hero-btn primary">Get Free Consultation</a>
              <a href="/services" className="hero-btn secondary">Explore Our Services</a>
            </div>
            <p className="hero-trust">
              Trusted technology partner for startups, SMEs, and growing enterprises.
            </p>
          </div>
          
          <div className="hero-image-preview">
            <div className="image-tracker">
              {heroImages.map((_, index) => (
                <div 
                  key={index} 
                  className={`tracker-dot ${index === currentImage ? 'active' : ''}`}
                  onClick={() => setCurrentImage(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REST OF THE CONTENT */}
      <div className="content-wrapper">
        {/* 🔹 INTRO / COMPANY OVERVIEW */}
        <section id="about" className="intro-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Who We Are</h2>
              <div className="title-underline"></div>
            </div>
            
            <div className="intro-content">
              <div className="intro-left">
                <h3 className="intro-heading">Your Growth-Focused Technology Partner</h3>
                <div className="intro-text">
                  <p>
                    Luvetha Tech Solutions Private Limited is a full-service technology and 
                    digital solutions company delivering <strong>UI/UX design, web & mobile 
                    application development, digital marketing, hosting services, and 
                    security testing (VAPT)</strong>.
                  </p>
                  <p>
                    We combine <strong>design thinking, modern development, data-driven 
                    marketing, and strong security practices</strong> to help businesses 
                    grow faster and operate smarter.
                  </p>
                </div>
              </div>
              
              <div className="intro-right">
                <div className="intro-features">
                  <div className="feature-item">
                    <div className="feature-icon">🎯</div>
                    <div className="feature-content">
                      <h4>User-Centric Solutions</h4>
                      <p>Focusing on end-user experience and satisfaction</p>
                    </div>
                  </div>
                  
                  <div className="feature-item">
                    <div className="feature-icon">📈</div>
                    <div className="feature-content">
                      <h4>Scalable Technology</h4>
                      <p>Building solutions that grow with your business</p>
                    </div>
                  </div>
                  
                  <div className="feature-item">
                    <div className="feature-icon">💼</div>
                    <div className="feature-content">
                      <h4>Business-Driven Approach</h4>
                      <p>Aligning technology with business objectives</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 SERVICES SECTION */}
        <section id="services" className="services-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Our Core Services</h2>
              <div className="title-underline"></div>
              <p className="section-subtitle">Comprehensive solutions designed to support your business at every digital stage.</p>
            </div>

            <div className="services-grid">
              {/* 🎨 UI/UX DESIGN */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">🎨</div>
                  <h3>UI/UX Design Solutions</h3>
                  <p className="service-subtitle">Design That Converts. Experiences That Engage.</p>
                </div>
                <p>Create intuitive, conversion-focused interfaces for seamless user experiences.</p>
                
                <div className="service-content">
                  <h4>What We Offer:</h4>
                  <ul className="offerings-list">
                    <li>User Research & Wireframing</li>
                    <li>UI Design for Web & Mobile</li>
                    <li>UX Optimization & Testing</li>
                    <li>Product & Dashboard Design</li>
                    <li>Brand-Aligned Visual Design</li>
                  </ul>
                  
                  <div className="service-highlight">
                    <h4>Why It Matters:</h4>
                    <p>Good design increases engagement and conversions.</p>
                  </div>
                </div>
                <a href="/services/ui-ux" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('UI/UX Design'); }}>Get started today →</a>
              </div>

              {/* 💻 WEB & MOBILE DEV */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">💻</div>
                  <h3>Web & Mobile App Development</h3>
                  <p className="service-subtitle">Powerful Applications Built for Performance</p>
                </div>
                <p>Build secure, fast, scalable applications with modern technologies.</p>
                
                <div className="service-content">
                  <h4>Our Services:</h4>
                  <ul className="offerings-list">
                    <li>Business Websites & Apps</li>
                    <li>Mobile App Development</li>
                    <li>Custom Software Solutions</li>
                    <li>API Integration & Backend</li>
                    <li>E-commerce & Admin Panels</li>
                  </ul>
                  
                  <div className="benefits-box">
                    <h4>Key Benefits:</h4>
                    <ul className="benefits-list">
                      <li>High Performance</li>
                      <li>Mobile-First</li>
                      <li>Secure & Scalable</li>
                    </ul>
                  </div>
                </div>
                <a href="/services/development" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Development'); }}>Get started today →</a>
              </div>

              {/* 📈 DIGITAL MARKETING */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">📈</div>
                  <h3>Digital Marketing</h3>
                  <p className="service-subtitle">Turn Traffic Into Leads. Leads Into Revenue.</p>
                </div>
                <p>Increase visibility, generate quality leads, and improve ROI.</p>
                
                <div className="service-content">
                  <h4>Marketing Solutions:</h4>
                  <ul className="offerings-list">
                    <li>Search Engine Optimization (SEO)</li>
                    <li>Google Ads & Paid Campaigns</li>
                    <li>Social Media Marketing</li>
                    <li>Lead Generation Campaigns</li>
                    <li>Conversion Landing Pages</li>
                  </ul>
                  
                  <div className="tagline-box">
                    <p className="tagline">Results-Driven. Data-Backed. Growth-Focused.</p>
                  </div>
                </div>
                <a href="/services/marketing" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Marketing'); }}>Get started today →</a>
              </div>

              {/* ☁️ HOSTING */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">☁️</div>
                  <h3>Hosting & Server Management</h3>
                  <p className="service-subtitle">Fast, Secure & Reliable Hosting</p>
                </div>
                <p>Expert server administrators ensure optimal performance.</p>
                
                <div className="service-content">
                  <h4>Hosting Solutions:</h4>
                  <ul className="offerings-list">
                    <li>Website & App Hosting</li>
                    <li>Cloud Hosting Solutions</li>
                    <li>Domain & Email Hosting</li>
                    <li>Server Management</li>
                    <li>Backup & Recovery</li>
                  </ul>
                  
                  <div className="benefits-box">
                    <h4>Why Choose Us:</h4>
                    <ul className="benefits-list">
                      <li>High Uptime</li>
                      <li>Fast Load Speeds</li>
                      <li>Scalable Infrastructure</li>
                    </ul>
                  </div>
                </div>
                <a href="/services/hosting" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Hosting'); }}>Get started today →</a>
              </div>

              {/* 🔐 SECURITY */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">🔐</div>
                  <h3>Security & VAPT Services</h3>
                  <p className="service-subtitle">Protect From Digital Threats</p>
                </div>
                <p><strong>VAPT</strong> to identify and fix security risks proactively.</p>
                
                <div className="service-content">
                  <h4>Security Services:</h4>
                  <ul className="offerings-list">
                    <li>Web App Security Testing</li>
                    <li>Mobile App Security Testing</li>
                    <li>Network Vulnerability Assessment</li>
                    <li>Penetration Testing</li>
                    <li>Compliance & Risk Reports</li>
                  </ul>
                  
                  <div className="tagline-box">
                    <p className="tagline">Stay Secure. Stay Compliant.</p>
                  </div>
                </div>
                <a href="/services/security" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Security'); }}>Get started today →</a>
              </div>

              {/* 🔄 IT CONSULTING */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">🔄</div>
                  <h3>IT Consulting</h3>
                  <p className="service-subtitle">Strategic Technology Advisory</p>
                </div>
                <p>Make informed technology decisions and optimize IT infrastructure.</p>
                
                <div className="service-content">
                  <h4>Consulting Services:</h4>
                  <ul className="offerings-list">
                    <li>Technology Strategy</li>
                    <li>IT Infrastructure Planning</li>
                    <li>Digital Transformation</li>
                    <li>Cloud Migration</li>
                    <li>IT Budget Optimization</li>
                  </ul>
                </div>
                <a href="/services/consulting" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Consulting'); }}>Get started today →</a>
              </div>

              {/* 🔧 SUPPORT */}
              <div className="service-card">
                <div className="service-header">
                  <div className="service-icon">🔧</div>
                  <h3>Support & Maintenance</h3>
                  <p className="service-subtitle">Reliable Ongoing Support</p>
                </div>
                <p>Ensure your systems run smoothly and efficiently.</p>
                
                <div className="service-content">
                  <h4>Support Services:</h4>
                  <ul className="offerings-list">
                    <li>24/7 Technical Support</li>
                    <li>Software Updates</li>
                    <li>Performance Monitoring</li>
                    <li>Bug Fixes</li>
                    <li>Security Updates</li>
                  </ul>
                </div>
                <a href="/services/support" className="get-started-link" onClick={(e) => { e.preventDefault(); handleServiceClick('Support'); }}>Get started today →</a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ACHIEVEMENT SECTION WITH LARGER IMAGES ================= */}
        <section className="achievement-full-section">
          {/* ================= STATS BAR ================= */}
          <div className="stats-bar" ref={statsRef}>
            <div className="stats-container">
              {/* Title */}
              <div className="stats-title-section">
                <p className="stats-tag">
                  Achievement
                </p>
                <div className="enhancing-title-container">
                  <span className="enhancing-title-top">We Are Enhancing</span>
                  <h3 className="enhancing-title-main">Business Success</h3>
                </div>
              </div>

              {/* Stats */}
              <Stat
                icon={<Briefcase size={28} />}
                value={12}
                suffix="+"
                label="Years of Experience"
                start={startCount}
              />
              <Stat
                icon={<FolderCheck size={28} />}
                value={3000}
                suffix="+"
                label="Projects"
                start={startCount}
              />
              <Stat
                icon={<Users size={28} />}
                value={260}
                suffix="+"
                label="Clients"
                start={startCount}
              />
              <Stat
                icon={<Headphones size={28} />}
                value={100}
                suffix="%"
                label="Friendly Support"
                start={startCount}
              />
            </div>
          </div>

          {/* ================= IMAGE + CARDS SECTION ================= */}
          <div className="images-cards-section">
            <div className="images-cards-container">
              {/* Left Image - LARGER */}
              <div className="main-image-container">
                <img
                  src={TeamDiscussion}
                  alt="Team Discussion"
                  className="main-image"
                />
                <div className="image-overlay-bg"></div>
              </div>

              {/* Right Cards - LARGER IMAGES */}
              <div className="cards-container">
                <ServiceCard
                  image={BusinessPlanning}
                  title="Business Planning, Strategy and Execution"
                  description="Our experts help businesses plan, strategize and execute solutions aligned with customer needs."
                />

                <ServiceCard
                  image={BoostCapacity}
                  title="Boost Your Capacity & Optimize Output with Our Developers"
                  description="Outsource skilled developers to save time, reduce cost and accelerate delivery."
                />
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 TECHNOLOGIES & PLATFORMS */}
        <section className="tech-section">
          <div className="tech-container">
            {/* LEFT IMAGE */}
            <div className="tech-image-box">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Business Growth Technology"
                className="tech-image"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="tech-content">
              <h2 className="tech-title">
                Technologies & <span>Platform</span>
              </h2>

              <p className="tech-desc">
                With our profound understanding of the latest digital platforms and
                technologies, we assist businesses in accelerating growth and
                gaining a competitive edge.
              </p>

              <ul className="tech-list">
                <li>
                  <span className="check-icon">✔</span>
                  <div>
                    <strong>Backend</strong>
                    <p>.NET | PHP | Java | Node | Python</p>
                  </div>
                </li>

                <li>
                  <span className="check-icon">✔</span>
                  <div>
                    <strong>Frontend</strong>
                    <p>Angular | VueJS | React</p>
                  </div>
                </li>

                <li>
                  <span className="check-icon">✔</span>
                  <div>
                    <strong>Mobile</strong>
                    <p>iOS | Android | Kotlin | Flutter | React Native</p>
                  </div>
                </li>

                <li>
                  <span className="check-icon">✔</span>
                  <div>
                    <strong>CMS</strong>
                    <p>WordPress | Shopify | Drupal</p>
                  </div>
                </li>

                <li>
                  <span className="check-icon">✔</span>
                  <div>
                    <strong>eCommerce</strong>
                    <p>Magento | WooCommerce | OpenCart | Shopify</p>
                  </div>
                </li>
              </ul>

              <button
                className="tech-btn"
                onClick={() => navigate("/contact")}
              >
                Get Started Today
              </button>
            </div>
          </div>
        </section>

        {/* 🔹 ENHANCED PROCESS SECTION */}
        <ProcessSection />

        {/* 🔹 CALL TO ACTION */}
        <section id="consultation" className="cta-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Let's Build Something Powerful Together</h2>
              <div className="title-underline"></div>
            </div>
            
            <div className="cta-content">
              <p className="cta-text">
                Whether you need a stunning design, a powerful application, better 
                online visibility, secure systems, or reliable hosting --- 
                <strong> we've got you covered</strong>.
              </p>
              
              <div className="cta-buttons">
                <a href="/contact" className="cta-btn primary">Book a Free Consultation</a>
                <a href="/contact" className="cta-btn secondary">Talk to Our Experts Today</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePageContent;