import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Navbar from '../components/Navbar';
import * as useAuthHook from '../hooks/useAuth';

// Mock HealthMonitor component
vi.mock('../components/HealthMonitor', () => ({
  default: () => <div data-testid="health-monitor">Mock Health</div>
}));

describe('Navbar Component', () => {
  it('renders correctly for unauthenticated users', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ 
      user: null, 
      isAuth: false, 
      logout: vi.fn() 
    });

    render(<Navbar activeTab="posts" setActiveTab={vi.fn()} />);
    
    expect(screen.getByText('Posts')).toBeInTheDocument();
    // Users tab should be hidden
    expect(screen.queryByText('Users')).not.toBeInTheDocument();
    // Logout button should be hidden
    expect(screen.queryByText('Logout')).not.toBeInTheDocument();
  });

  it('renders correctly for authenticated users', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ 
      user: { name: 'Alice Kumar' }, 
      isAuth: true, 
      logout: vi.fn() 
    });

    render(<Navbar activeTab="posts" setActiveTab={vi.fn()} />);
    
    expect(screen.getByText('Posts')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Alice Kumar')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  it('calls logout when the logout button is clicked', () => {
    const logoutMock = vi.fn();
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ 
      user: { name: 'Alice Kumar' }, 
      isAuth: true, 
      logout: logoutMock 
    });

    render(<Navbar activeTab="posts" setActiveTab={vi.fn()} />);
    
    fireEvent.click(screen.getByText('Logout'));
    expect(logoutMock).toHaveBeenCalled();
  });

  it('calls setActiveTab when tabs are clicked', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ 
      user: { name: 'Alice Kumar' }, 
      isAuth: true, 
      logout: vi.fn() 
    });
    
    const setActiveTabMock = vi.fn();
    render(<Navbar activeTab="posts" setActiveTab={setActiveTabMock} />);
    
    fireEvent.click(screen.getByText('Users'));
    expect(setActiveTabMock).toHaveBeenCalledWith('users');
  });
});
