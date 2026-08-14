import { useState, useEffect } from 'react';
import type { Order, OrderStatus } from '../types';
import { supabase } from '../lib/supabase';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // 1. Fetch initial orders
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('timestamp', { ascending: false });
        
      if (error) {
        console.error('Error fetching orders:', error);
        return;
      }
      
      if (data) {
        setOrders(data as Order[]);
      }
    };

    fetchOrders();

    // 2. Set up realtime subscription
    const subscription = supabase
      .channel('public:orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
        // Handle realtime updates
        if (payload.eventType === 'INSERT') {
          setOrders(prev => {
            if (prev.some(o => o.id === (payload.new as Order).id)) return prev;
            return [payload.new as Order, ...prev];
          });
        } else if (payload.eventType === 'UPDATE') {
          setOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new as Order : o));
        } else if (payload.eventType === 'DELETE') {
          setOrders(prev => prev.filter(o => o.id !== payload.old.id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const addOrder = async (order: Order) => {
    // Optimistic UI update
    setOrders(prev => [order, ...prev]);
    
    // Send to Supabase
    const { error } = await supabase
      .from('orders')
      .insert([order]);
      
    if (error) {
      console.error('Error adding order:', error);
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    // Optimistic UI update
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    
    // Send to Supabase
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);
      
    if (error) {
      console.error('Error updating order status:', error);
    }
  };

  return { orders, addOrder, updateOrderStatus };
};
