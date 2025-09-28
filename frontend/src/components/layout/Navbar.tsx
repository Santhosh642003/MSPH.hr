import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Brain, LogOut, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo and Sidebar Toggle */}
        <div className="flex items-center gap-4">
          <SidebarTrigger className="md:hidden" />
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-xl">
            <div className="p-2 rounded-lg gradient-primary">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="hidden sm:inline">HR AI Assistant</span>
          </Link>
        </div>

        {/* Navigation Links - Hidden on mobile since we have sidebar */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/dashboard/chat"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive('/dashboard/chat') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Chat
          </Link>
          <Link 
            to="/dashboard/questionnaire"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive('/dashboard/questionnaire') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Questionnaire
          </Link>
          <Link 
            to="/dashboard/summary"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive('/dashboard/summary') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Summary
          </Link>
        </nav>

        {/* User Menu */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {user.email.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Account</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
};

export default Navbar;