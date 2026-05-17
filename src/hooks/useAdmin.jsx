import { useState, useEffect } from "react";
// import { supabase } from '@/integrations/supabase/client';
import { useAuth } from "@/contexts/AuthContext.jsx";

export const useAdmin = () => {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        // Check if user has admin flag set
        // Only yashagathamudi@gmail.com should have admin access
        const isAdminUser = user.isAdmin === true || user.email === "yashagathamudi@gmail.com";
        setIsAdmin(isAdminUser);
      } catch (error) {
        console.error("Error checking admin status:", error);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdminStatus();
  }, [user]);

  return { isAdmin, loading };
};
