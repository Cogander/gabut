
import math
import time
import os

WIDTH = 70
HEIGHT = 30

def create_tree(angle):
    screen = [[" " for _ in range(WIDTH)] for _ in range(HEIGHT)]
    depth = [[-999 for _ in range(WIDTH)] for _ in range(HEIGHT)]

    points = []

    # Membuat permukaan pohon 3D
    for y in range(1, 17):
        radius = (16 - y) * 0.65

        for a in range(360):
            theta = math.radians(a)

            x = radius * math.cos(theta)
            z = radius * math.sin(theta)

            xr = x * math.cos(angle) - z * math.sin(angle)
            zr = x * math.sin(angle) + z * math.cos(angle)

            points.append((xr, y, zr, "*"))

    # Ornamen warna-warni
    for y in range(3, 16, 3):
        radius = (16 - y) * 0.65

        for a in range(0, 360, 60):
            theta = math.radians(a)

            x = radius * math.cos(theta)
            z = radius * math.sin(theta)

            xr = x * math.cos(angle) - z * math.sin(angle)
            zr = x * math.sin(angle) + z * math.cos(angle)

            points.append((xr, y, zr, "o"))

    # Batang pohon
    for y in range(17, 22):
        for x in range(-1, 2):
            points.append((x, y, 0, "|"))

    # Bintang
    points.append((0, 0, 0, "★"))

    # Proyeksi 3D ke layar 2D
    for x, y, z, char in points:
        scale = 1 / (1 + z * 0.025)

        sx = int(WIDTH / 2 + x * 2.2 * scale)
        sy = int(HEIGHT / 2 + (y - 11) * 1.1 * scale)

        if 0 <= sx < WIDTH and 0 <= sy < HEIGHT:
            if z > depth[sy][sx]:
                depth[sy][sx] = z
                screen[sy][sx] = char

    return "\n".join("".join(row) for row in screen)


angle = 0

try:
    while True:
        os.system("cls" if os.name == "nt" else "clear")

        print("\033[92m")
        print(create_tree(angle))
        print("\033[0m")
        print("       MERRY CHRISTMAS 2026!")
        print("          3D ROTATING TREE")

        angle += 0.12
        time.sleep(0.05)

except KeyboardInterrupt:
    print("\nMerry Christmas! 🎄")
