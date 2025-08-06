import React from 'react';
import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    TableContainer,
} from '@mui/material';

interface Column<T> {
    key: keyof T | string;
    label: string;
    render?: (row: T) => React.ReactNode;
    width?: string | number;
    align?: 'left' | 'right' | 'center';
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
}

function DataTable<T>({ data, columns }: DataTableProps<T>) {
    return (
        <Paper
            elevation={0}
            sx={{
                border: '1px solid #E0E0E0',
                borderRadius: 2,
                overflow: 'hidden',
            }}
        >
            <TableContainer>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            {columns.map((col) => (
                                <TableCell
                                    key={String(col.key)}
                                    align={col.align || 'left'}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: '0.875rem',
                                        backgroundColor: '#FAFAFA',
                                        color: '#424242',
                                        borderBottom: '1px solid #E0E0E0',
                                        whiteSpace: 'nowrap',
                                        paddingY: 1.5,
                                        paddingX: 2,
                                    }}
                                    style={{ width: col.width }}
                                >
                                    {col.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, rowIndex) => (
                            <TableRow
                                key={rowIndex}
                                hover
                                sx={{
                                    backgroundColor: rowIndex % 2 === 0 ? '#fff' : '#F9FAFB',
                                    transition: 'background-color 0.2s ease',
                                    '&:hover': {
                                        backgroundColor: '#f1f1f1',
                                    },
                                }}
                            >
                                {columns.map((col) => (
                                    <TableCell
                                        key={String(col.key)}
                                        align={col.align || 'left'}
                                        sx={{
                                            borderBottom: '1px solid #E0E0E0',
                                            fontSize: '0.875rem',
                                            paddingY: 1.25,
                                            paddingX: 2,
                                        }}
                                    >
                                        {col.render ? col.render(row) : (row as any)[col.key]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
}

export default DataTable;