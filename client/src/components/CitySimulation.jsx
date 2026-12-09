import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Zap, AlertTriangle, TrendingUp } from 'lucide-react';

export default function CitySimulation({ districts, onComplete }) {
  const svgRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [metrics, setMetrics] = useState({});
  const [activeScenario, setActiveScenario] = useState(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Initialize district positions in a city grid layout
    const districtPositions = {
      'customer-service': { x: 200, y: 150 },
      'data-processing': { x: 500, y: 150 },
      'security-hub': { x: 800, y: 150 },
      orchestration: { x: 350, y: 400 },
      monitoring: { x: 650, y: 400 },
      'ml-factory': { x: 500, y: 650 },
    };

    // Define traffic patterns between districts
    const trafficRoutes = [
      { from: 'customer-service', to: 'orchestration', type: 'request', color: '#3b82f6' },
      { from: 'orchestration', to: 'data-processing', type: 'data', color: '#8b5cf6' },
      { from: 'orchestration', to: 'ml-factory', type: 'data', color: '#8b5cf6' },
      { from: 'security-hub', to: 'orchestration', type: 'alert', color: '#ef4444' },
      { from: 'monitoring', to: 'orchestration', type: 'metric', color: '#10b981' },
      { from: 'data-processing', to: 'customer-service', type: 'response', color: '#06b6d4' },
      { from: 'ml-factory', to: 'data-processing', type: 'model', color: '#f97316' },
    ];

    const svg = d3.select(svgRef.current);

    svg.selectAll('*').remove();

    // Create main group
    const g = svg.append('g');

    // Add zoom behavior
    const zoom = d3
      .zoom()
      .scaleExtent([0.5, 2])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Create gradient definitions for glowing effects
    const defs = svg.append('defs');

    districts.forEach((district) => {
      const gradient = defs
        .append('radialGradient')
        .attr('id', `glow-${district.id}`)
        .attr('cx', '50%')
        .attr('cy', '50%')
        .attr('r', '50%');

      gradient
        .append('stop')
        .attr('offset', '0%')
        .attr('stop-color', district.color.replace('bg-', '#'))
        .attr('stop-opacity', 0.8);

      gradient
        .append('stop')
        .attr('offset', '100%')
        .attr('stop-color', district.color.replace('bg-', '#'))
        .attr('stop-opacity', 0.2);
    });

    // Draw connection lines between districts
    const linkGroup = g.append('g').attr('class', 'connections');

    trafficRoutes.forEach((route) => {
      const fromPos = districtPositions[route.from];
      const toPos = districtPositions[route.to];

      if (fromPos && toPos) {
        linkGroup
          .append('line')
          .attr('x1', fromPos.x)
          .attr('y1', fromPos.y)
          .attr('x2', toPos.x)
          .attr('y2', toPos.y)
          .attr('stroke', '#444')
          .attr('stroke-width', 2)
          .attr('stroke-dasharray', '5,5')
          .attr('opacity', 0.3);
      }
    });

    // Draw districts
    const districtGroup = g.append('g').attr('class', 'districts');

    districts.forEach((district) => {
      const pos = districtPositions[district.id];
      if (!pos) return;

      const districtNode = districtGroup
        .append('g')
        .attr('class', 'district-node')
        .attr('transform', `translate(${pos.x},${pos.y})`)
        .style('cursor', 'pointer')
        .on('click', () => {
          setSelectedDistrict(district);
        });

      // Outer glow circle (pulsing)
      districtNode
        .append('circle')
        .attr('r', 65)
        .attr('fill', `url(#glow-${district.id})`)
        .attr('opacity', 0.4)
        .transition()
        .duration(2000)
        .ease(d3.easeSinInOut)
        .attr('r', 70)
        .transition()
        .duration(2000)
        .ease(d3.easeSinInOut)
        .attr('r', 65)
        .on('end', function repeat() {
          d3.select(this)
            .transition()
            .duration(2000)
            .ease(d3.easeSinInOut)
            .attr('r', 70)
            .transition()
            .duration(2000)
            .ease(d3.easeSinInOut)
            .attr('r', 65)
            .on('end', repeat);
        });

      // Main district circle
      districtNode
        .append('circle')
        .attr('r', 50)
        .attr('fill', district.color.replace('bg-', '#').replace('-500', ''))
        .attr('stroke', '#fff')
        .attr('stroke-width', 3)
        .attr('filter', 'drop-shadow(0 0 10px rgba(255,255,255,0.5))');

      // District icon (using text for now)
      districtNode
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '-0.3em')
        .attr('fill', 'white')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .text(district.name.split(' ')[0]);

      // District status indicator
      districtNode
        .append('circle')
        .attr('class', 'status-indicator')
        .attr('r', 8)
        .attr('cx', 35)
        .attr('cy', -35)
        .attr('fill', '#10b981')
        .attr('stroke', '#fff')
        .attr('stroke-width', 2);

      // Metric counter (will be updated dynamically)
      districtNode
        .append('text')
        .attr('class', 'metric-text')
        .attr('text-anchor', 'middle')
        .attr('dy', '1.2em')
        .attr('fill', 'white')
        .attr('font-size', '11px')
        .attr('opacity', 0.8)
        .text('0 req/s');
    });

    // Particle system for showing data flow
    const particleGroup = g.append('g').attr('class', 'particles');

    function createParticle(route) {
      const fromPos = districtPositions[route.from];
      const toPos = districtPositions[route.to];

      if (!fromPos || !toPos) return;

      const particle = particleGroup
        .append('circle')
        .attr('r', 5)
        .attr('fill', route.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 1)
        .attr('cx', fromPos.x)
        .attr('cy', fromPos.y)
        .attr('opacity', 0);

      // Fade in, move, fade out
      particle
        .transition()
        .duration(200)
        .attr('opacity', 1)
        .transition()
        .duration(1500)
        .ease(d3.easeLinear)
        .attrTween('cx', () => (t) => fromPos.x + (toPos.x - fromPos.x) * t)
        .attrTween('cy', () => (t) => fromPos.y + (toPos.y - fromPos.y) * t)
        .transition()
        .duration(200)
        .attr('opacity', 0)
        .remove();

      // Update metrics
      setMetrics((prev) => ({
        ...prev,
        [route.to]: (prev[route.to] || 0) + 1,
      }));
    }

    // Animation loop
    function animate() {
      if (isRunning) {
        // Create random particles on routes
        const route = trafficRoutes[Math.floor(Math.random() * trafficRoutes.length)];
        createParticle(route);

        // Vary timing based on scenario
        const delay = activeScenario?.type === 'spike' ? 100 : 500;
        animationRef.current = setTimeout(animate, delay);
      }
    }

    if (isRunning) {
      animate();
    }

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [districts, isRunning, activeScenario]);

  // Update metric displays
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);

    districts.forEach((district) => {
      const metricValue = metrics[district.id] || 0;
      const rate = (metricValue / 10).toFixed(1); // Requests per second estimate

      svg
        .select('.districts')
        .selectAll('.district-node')
        .filter((_, i) => districts[i]?.id === district.id)
        .select('.metric-text')
        .text(`${rate} req/s`);
    });
  }, [metrics, districts]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setMetrics({});
    setActiveScenario(null);
    setSelectedDistrict(null);
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  };

  const triggerScenario = (scenarioType) => {
    setActiveScenario({ type: scenarioType });
    setIsRunning(true);

    // Auto-complete after observing for 10 seconds
    setTimeout(() => {
      if (onComplete) {
        onComplete(true);
      }
    }, 10000);
  };

  return (
    <div className="relative">
      {/* SVG Canvas */}
      <svg
        ref={svgRef}
        width="100%"
        height="800"
        className="border-2 border-border rounded-lg bg-background"
      />

      {/* Control Panel */}
      <div className="absolute top-4 left-4 space-y-2 bg-card/90 backdrop-blur p-4 rounded-lg border border-border">
        <h3 className="text-card-foreground font-semibold mb-3 text-sm">City Controls</h3>
        <div className="flex gap-2">
          <Button size="sm" onClick={handleStart} disabled={isRunning} className="gap-2">
            <Play className="w-4 h-4" />
            Start
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handlePause}
            disabled={!isRunning}
            className="gap-2"
          >
            <Pause className="w-4 h-4" />
            Pause
          </Button>
          <Button size="sm" variant="destructive" onClick={handleReset} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </div>

      {/* Scenarios Panel */}
      <div className="absolute top-4 right-4 space-y-2 bg-card/90 backdrop-blur p-4 rounded-lg border border-border w-64">
        <h3 className="text-card-foreground font-semibold mb-3 text-sm">Enterprise Scenarios</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={() => triggerScenario('spike')}
          className="w-full gap-2 justify-start"
        >
          <Zap className="w-4 h-4 text-yellow-400" />
          Traffic Spike
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => triggerScenario('failure')}
          className="w-full gap-2 justify-start"
        >
          <AlertTriangle className="w-4 h-4 text-red-400" />
          District Failure
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => triggerScenario('scale')}
          className="w-full gap-2 justify-start"
        >
          <TrendingUp className="w-4 h-4 text-green-400" />
          Scale Up
        </Button>
        {activeScenario && (
          <div className="mt-3 pt-3 border-t border-border">
            <Badge className="bg-destructive/10 text-destructive">
              Scenario Active: {activeScenario.type}
            </Badge>
          </div>
        )}
      </div>

      {/* District Info Panel */}
      {selectedDistrict && (
        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur p-4 rounded-lg border border-border w-80">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-card-foreground font-semibold">{selectedDistrict.name}</h3>
            <button
              onClick={() => setSelectedDistrict(null)}
              className="text-muted-foreground hover:text-card-foreground"
            >
              ✕
            </button>
          </div>
          <p className="text-muted-foreground text-sm mb-3">{selectedDistrict.description}</p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Throughput:</span>
              <span className="text-primary">{(metrics[selectedDistrict.id] || 0) / 10} req/s</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Health:</span>
              <span className="text-primary">100%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Agents:</span>
              <span className="text-primary">{selectedDistrict.agents.length}</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1">Active Agents:</p>
            <div className="flex flex-wrap gap-1">
              {selectedDistrict.agents.map((agent) => (
                <Badge key={agent} variant="outline" className="text-xs">
                  {agent}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* System Metrics */}
      <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur p-4 rounded-lg border border-border">
        <h3 className="text-card-foreground font-semibold mb-2 text-sm">System Metrics</h3>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Total Requests:</span>
            <span className="text-card-foreground font-mono">
              {Object.values(metrics).reduce((a, b) => a + b, 0)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Active Districts:</span>
            <span className="text-primary font-mono">{districts.length}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">System Health:</span>
            <span className="text-primary font-mono">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
