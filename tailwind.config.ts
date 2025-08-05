
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		screens: {
			'xs': '375px',
			'sm': '640px',
			'md': '768px',
			'lg': '1024px',
			'xl': '1280px',
			'2xl': '1536px',
			'3xl': '1920px',
		},
		container: {
			center: true,
			padding: {
				DEFAULT: '1rem',
				sm: '2rem',
				lg: '4rem',
				xl: '5rem',
				'2xl': '6rem',
			},
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Enhanced NexaSkill gaming colors
				charcoal: "#0D0D0D",
				"deep-gray": "#1A1A1A",
				"muted-navy": "#131926",
				"electric-blue": "#00FFFF",
				"neon-green": "#39FF14",
				"metallic-gold": "#FFD700",
				"cyber-purple": "#8A2BE2",
				"plasma-pink": "#FF1493",
				"volt-yellow": "#FFFF00",
				"matrix-green": "#00FF41",
				"hologram-blue": "#4169E1",
				"light-gray": "#E0E0E0",
				"muted-gray": "#A0A0A0",
				"error-red": "#FF3B30",
				"success-green": "#34C759",
				"warning-orange": "#FF9500",
				"info-blue": "#007AFF",
			},
			spacing: {
				'18': '4.5rem',
				'88': '22rem',
				'128': '32rem',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					"0%": {
						opacity: "0",
						transform: "translateY(10px)"
					},
					"100%": {
						opacity: "1",
						transform: "translateY(0)"
					}
				},
				'scale-in': {
					"0%": {
						transform: "scale(0.95)",
						opacity: "0"
					},
					"100%": {
						transform: "scale(1)",
						opacity: "1"
					}
				},
				'glow-pulse': {
					'0%, 100%': {
						boxShadow: '0 0 8px 2px rgba(0, 255, 255, 0.2)'
					},
					'50%': {
						boxShadow: '0 0 25px 8px rgba(0, 255, 255, 0.6)'
					}
				},
				'float-smooth': {
					'0%, 100%': {
						transform: 'translateY(0px) rotate(0deg)'
					},
					'50%': {
						transform: 'translateY(-10px) rotate(2deg)'
					}
				},
				'electric-flow': {
					'0%': {
						backgroundPosition: '0% 50%'
					},
					'50%': {
						backgroundPosition: '100% 50%'
					},
					'100%': {
						backgroundPosition: '0% 50%'
					}
				},
				'neon-flicker': {
					'0%, 100%': {
						opacity: '1',
						textShadow: '0 0 10px rgba(0, 255, 255, 0.8), 0 0 20px rgba(0, 255, 255, 0.6)'
					},
					'50%': {
						opacity: '0.8',
						textShadow: '0 0 5px rgba(0, 255, 255, 0.4), 0 0 10px rgba(0, 255, 255, 0.3)'
					}
				},
				'matrix-rain': {
					'0%': {
						transform: 'translateY(-100%)',
						opacity: '0'
					},
					'50%': {
						opacity: '1'
					},
					'100%': {
						transform: 'translateY(100vh)',
						opacity: '0'
					}
				},
				'cyber-glitch': {
					'0%, 100%': {
						transform: 'translate(0)',
						filter: 'hue-rotate(0deg)'
					},
					'20%': {
						transform: 'translate(-2px, 2px)',
						filter: 'hue-rotate(90deg)'
					},
					'40%': {
						transform: 'translate(-2px, -2px)',
						filter: 'hue-rotate(180deg)'
					},
					'60%': {
						transform: 'translate(2px, 2px)',
						filter: 'hue-rotate(270deg)'
					},
					'80%': {
						transform: 'translate(2px, -2px)',
						filter: 'hue-rotate(360deg)'
					}
				},
				'hologram-scan': {
					'0%': {
						backgroundPosition: '0% 0%'
					},
					'100%': {
						backgroundPosition: '100% 100%'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.3s ease-out',
				'scale-in': 'scale-in 0.2s ease-out',
				'glow-pulse': 'glow-pulse 2s infinite',
				'float-smooth': 'float-smooth 6s ease-in-out infinite',
				'electric-flow': 'electric-flow 3s linear infinite',
				'neon-flicker': 'neon-flicker 2s ease-in-out infinite',
				'matrix-rain': 'matrix-rain 3s linear infinite',
				'cyber-glitch': 'cyber-glitch 0.3s ease-in-out infinite',
				'hologram-scan': 'hologram-scan 2s linear infinite',
			},
			backdropBlur: {
				xs: '2px',
			},
			boxShadow: {
				'glow-sm': '0 0 10px rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 255, 0.2)',
				'glow-md': '0 0 15px rgba(0, 255, 255, 0.6), 0 0 30px rgba(0, 255, 255, 0.3)',
				'glow-lg': '0 0 20px rgba(0, 255, 255, 0.7), 0 0 40px rgba(0, 255, 255, 0.4)',
				'inner-glow': 'inset 0 0 10px rgba(0, 255, 255, 0.3)',
				'neon-cyan': '0 0 5px #00FFFF, 0 0 10px #00FFFF, 0 0 15px #00FFFF',
				'neon-green': '0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 15px #39FF14',
				'neon-purple': '0 0 5px #8A2BE2, 0 0 10px #8A2BE2, 0 0 15px #8A2BE2',
				'cyber-deep': '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 50px rgba(0, 255, 255, 0.1)',
			},
			fontFamily: {
				sans: ["Inter", "sans-serif"],
				heading: ["Poppins", "sans-serif"],
				gaming: ["Orbitron", "monospace"],
				mono: ["Fira Code", "monospace"]
			},
			backgroundImage: {
				'cyber-grid': 'linear-gradient(rgba(0,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,.1) 1px, transparent 1px)',
				'hologram': 'linear-gradient(45deg, transparent 30%, rgba(0,255,255,0.1) 50%, transparent 70%)',
				'electric-gradient': 'linear-gradient(135deg, #00FFFF 0%, #39FF14 50%, #00FFFF 100%)',
				'gaming-mesh': 'radial-gradient(circle at 25% 25%, rgba(0,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(57,255,20,0.2) 0%, transparent 50%)',
			},
			backgroundSize: {
				'cyber-grid': '20px 20px',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
